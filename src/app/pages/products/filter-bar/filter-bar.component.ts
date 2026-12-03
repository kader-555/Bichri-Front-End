import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { categoryTree } from '../../../models';
import type { Category, City, PriceRange, ProductFilters } from '../../../models';
import { SORT_OPTIONS, toId } from '../product-query';

/** The range inputs move between 0 and this number; we convert it to a price. */
const SLIDER_POSITIONS = 1000;
/** Small step, used in the first part of the track. */
const FINE_STEP = 10;
/** Prices up to this value use the first part of the track (small steps). */
const PRICE_BREAK = 50000;
/** Share of the track used by the small steps (70%). */
const FINE_ZONE = 0.7;

interface PriceScale {
  min: number;
  max: number;
  /** Price where the steps change from small to big. */
  breakAt: number;
  /** Position (0..1000) where the steps change. */
  split: number;
  /** Big step, used after the split. */
  coarseStep: number;
}

/** A "round" step: 10700 → 10000, 860 → 100. Never below FINE_STEP. */
function niceStep(value: number): number {
  return Math.max(FINE_STEP, 10 ** Math.floor(Math.log10(Math.max(value, 1))));
}

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.css',
})
export class FilterBarComponent {
  readonly filters = input.required<ProductFilters>();
  readonly categories = input<Category[]>([]);
  readonly cities = input<City[]>([]);
  readonly priceRange = input<PriceRange | null>(null);

  readonly changed = output<Partial<ProductFilters>>();
  readonly cleared = output<void>();

  readonly sortOptions = SORT_OPTIONS;

  /** Categories in tree order; subcategories are indented under their parent. */
  readonly categoryOptions = computed(() =>
    categoryTree(this.categories()).map(({ category, depth }) => ({
      id: category.id,
      // <option> can't be styled with padding, so indent with no-break spaces.
      label: '   '.repeat(depth) + (depth ? '- ' : '') + category.name,
    })),
  );

  /** Show "clear all" only when a real filter is set (not just page/sort). */
  readonly hasFilters = computed(() => {
    const f = this.filters();
    return !!(f.search || f.category || f.city || f.min_price !== undefined
      || f.max_price !== undefined || f.is_available);
  });

  onCategory(value: string): void { this.changed.emit({ category: toId(value) }); }
  onCity(value: string): void { this.changed.emit({ city: toId(value) }); }
  onAvailable(checked: boolean): void { this.changed.emit({ is_available: checked || undefined }); }
  onOrdering(value: string): void { this.changed.emit({ ordering: value || undefined }); }
  onClearSearch(): void { this.changed.emit({ search: undefined }); }

  // ----- Price slider -----
  // Two speeds: the first 70% of the track moves in small steps (10) up to
  // PRICE_BREAK, the last 30% moves in big steps up to the highest price.
  // The <input type="range"> works with positions 0..1000, converted to prices.

  readonly positions = SLIDER_POSITIONS;

  /** The price scale. null = no slider (no products, or one single price). */
  readonly scale = computed<PriceScale | null>(() => {
    const r = this.priceRange();
    if (!r || r.max <= r.min) return null;

    const min = Math.floor(r.min / FINE_STEP) * FINE_STEP;
    const fineMax = Math.ceil(r.max / FINE_STEP) * FINE_STEP;

    // Everything is cheap: one slow zone on the whole track.
    if (fineMax <= PRICE_BREAK) {
      return { min, max: fineMax, breakAt: fineMax, split: SLIDER_POSITIONS, coarseStep: FINE_STEP };
    }

    const breakAt = Math.max(min, PRICE_BREAK);
    const coarseStep = niceStep((r.max - breakAt) / 100);
    const max = Math.ceil(r.max / coarseStep) * coarseStep;
    // Everything is expensive: one fast zone on the whole track.
    const split = breakAt > min ? Math.round(SLIDER_POSITIONS * FINE_ZONE) : 0;
    return { min, max, breakAt, split, coarseStep };
  });

  /** Live values (prices) while dragging. Reset from the URL whenever filters change. */
  readonly minDraft = linkedSignal(() => this.filters().min_price ?? this.scale()?.min ?? 0);
  readonly maxDraft = linkedSignal(() => this.filters().max_price ?? this.scale()?.max ?? 0);

  /** Handle positions (0..1000) for the current drafts. */
  readonly minPos = computed(() => this.toPosition(this.minDraft()));
  readonly maxPos = computed(() => this.toPosition(this.maxDraft()));

  /** Where the green part starts and ends, in % of the track. */
  readonly fill = computed(() => ({
    from: (this.minPos() / SLIDER_POSITIONS) * 100,
    to: (this.maxPos() / SLIDER_POSITIONS) * 100,
  }));

  /** Price → handle position. */
  toPosition(price: number): number {
    const s = this.scale();
    if (!s) return 0;
    const p = Math.min(Math.max(price, s.min), s.max);
    if (p <= s.breakAt) {
      return s.breakAt === s.min ? 0 : Math.round(((p - s.min) / (s.breakAt - s.min)) * s.split);
    }
    return Math.round(s.split + ((p - s.breakAt) / (s.max - s.breakAt)) * (SLIDER_POSITIONS - s.split));
  }

  /** Handle position → price, rounded to the step of its zone. */
  toPriceAt(position: number): number {
    const s = this.scale();
    if (!s) return 0;
    if (position <= s.split) {
      const raw = s.split === 0 ? s.min : s.min + (position / s.split) * (s.breakAt - s.min);
      return Math.min(Math.round(raw / FINE_STEP) * FINE_STEP, s.breakAt);
    }
    const raw = s.breakAt + ((position - s.split) / (SLIDER_POSITIONS - s.split)) * (s.max - s.breakAt);
    return Math.min(Math.max(Math.round(raw / s.coarseStep) * s.coarseStep, s.breakAt), s.max);
  }

  /** While dragging the min handle: it can't pass the max handle. */
  onMinInput(el: HTMLInputElement): void {
    const price = Math.min(this.toPriceAt(Number(el.value)), this.maxDraft());
    el.value = String(this.toPosition(price));
    this.minDraft.set(price);
  }

  onMaxInput(el: HTMLInputElement): void {
    const price = Math.max(this.toPriceAt(Number(el.value)), this.minDraft());
    el.value = String(this.toPosition(price));
    this.maxDraft.set(price);
  }

  /** On release: write to the URL. A handle at its end = no limit. */
  commitPrice(): void {
    const s = this.scale();
    if (!s) return;
    const min = this.minDraft();
    const max = this.maxDraft();
    this.changed.emit({
      min_price: min > s.min ? min : undefined,
      max_price: max < s.max ? max : undefined,
    });
  }
}
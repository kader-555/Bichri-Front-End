import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import type { Category } from '../models';

/** UI texts (kept together so they are easy to extract for translation later). */
const TEXT = {
  title: 'تصفّح حسب الفئة',
  seeAll: 'عرض الكل',
  prev: 'الفئات السابقة',
  next: 'الفئات التالية',
} as const;

/** Number of skeleton tiles shown while loading. */
const SKELETON_COUNT = 8;

@Component({
  selector: 'app-category',
  imports: [RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent {
  private readonly productService = inject(ProductService);

  readonly text = TEXT;
  readonly skeletons = Array.from({ length: SKELETON_COUNT }, (_, i) => i);

  private readonly categories = signal<Category[]>([]);
  readonly loading = signal(true);
  private readonly failed = signal(false);

  /** Main categories only (no parent). */
  readonly mainCategories = computed(() =>
    this.categories().filter((c) => c.parent_id === null),
  );

  /** Hide the whole section when the list is empty or failed to load. */
  readonly visible = computed(
    () => this.loading() || (!this.failed() && this.mainCategories().length > 0),
  );

  /** Whether the row can still scroll toward the start / end. */
  readonly canPrev = signal(false);
  readonly canNext = signal(false);

  private readonly track = viewChild<ElementRef<HTMLElement>>('track');

  constructor() {
    this.productService.getCategories().subscribe({
      next: (list) => {
        this.categories.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });

    // Browser only: re-check the arrows after the tiles change.
    afterRenderEffect(() => {
      this.mainCategories();
      this.loading();
      this.updateArrows();
    });

    // Browser only: start at the first category. When the tiles replace the skeletons,
    // scroll snapping can leave the row in the middle.
    afterRenderEffect(() => {
      this.mainCategories();
      this.track()?.nativeElement.scrollTo({ left: 0, behavior: 'instant' });
    });

    // Browser only: re-check the arrows when the row is resized.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.track()?.nativeElement;
      if (!el) return;
      const observer = new ResizeObserver(() => this.updateArrows());
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Called on scroll and resize: show each arrow only if there is more to see. */
  updateArrows(): void {
    const el = this.track()?.nativeElement;
    if (!el) return;
    // In RTL, scrollLeft goes from 0 (start) to negative values, so use its absolute value.
    const position = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    this.canPrev.set(position > 1);
    this.canNext.set(position < max - 1);
  }

  /** Scroll by one "page". "Next" moves toward the end (to the left in RTL). */
  scroll(direction: 1 | -1): void {
    const el = this.track()?.nativeElement;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollBy({ left: direction * rtl * el.clientWidth, behavior: 'smooth' });
  }
}

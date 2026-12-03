import { Component, computed, input, output } from '@angular/core';
import type { Category, City, ProductFilters } from '../../../models';
import { SORT_OPTIONS, toId, toPrice } from '../product-query';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.css',
})
export class FilterBarComponent {
  readonly filters = input.required<ProductFilters>();
  readonly categories = input<Category[]>([]);
  readonly cities = input<City[]>([]);

  readonly changed = output<Partial<ProductFilters>>();
  readonly cleared = output<void>();

  readonly sortOptions = SORT_OPTIONS;

  /** Show "clear all" only when a real filter is set (not just page/sort). */
  readonly hasFilters = computed(() => {
    const f = this.filters();
    return !!(f.search || f.category || f.city || f.min_price !== undefined
      || f.max_price !== undefined || f.is_available);
  });

  onCategory(value: string): void { this.changed.emit({ category: toId(value) }); }
  onCity(value: string): void { this.changed.emit({ city: toId(value) }); }
  onMinPrice(value: string): void { this.changed.emit({ min_price: toPrice(value) }); }
  onMaxPrice(value: string): void { this.changed.emit({ max_price: toPrice(value) }); }
  onAvailable(checked: boolean): void { this.changed.emit({ is_available: checked || undefined }); }
  onOrdering(value: string): void { this.changed.emit({ ordering: value || undefined }); }
  onClearSearch(): void { this.changed.emit({ search: undefined }); }
}
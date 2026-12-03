import type { ParamMap } from '@angular/router';
import type { ProductFilters } from '../../models';

export const PAGE_SIZE = 24; // 6 per row on desktop → 4 rows

export const SORT_OPTIONS = [
  { value: '', label: 'الأحدث' },        // backend default: newest first
  { value: 'price', label: 'السعر: من الأقل' },
  { value: '-price', label: 'السعر: من الأعلى' },
] as const;

/** "3" → 3. Anything that isn't a positive whole number → undefined. */
export function toId(value: string | null): number | undefined {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

/** "150" → 150. Empty, negative or not a number → undefined. */
export function toPrice(value: string | null): number | undefined {
  if (value === null || value.trim() === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

/** Reads the URL query params into a clean ProductFilters object. */
export function readFilters(params: ParamMap): ProductFilters {
  const ordering = params.get('ordering') ?? '';
  return {
    search: params.get('search')?.trim() || undefined,
    category: toId(params.get('category')),
    city: toId(params.get('city')),
    min_price: toPrice(params.get('min_price')),
    max_price: toPrice(params.get('max_price')),
    is_available: params.get('is_available') === 'true' || undefined,
    ordering: SORT_OPTIONS.some((s) => s.value === ordering) && ordering ? ordering : undefined,
    page: toId(params.get('page')),
  };
}
/** ProductImageSerializer response. The serializer excludes the product field. */
export interface ProductImage {
  id: number;
  /** Image URL. */
  image: string;
  position: number;
}

/**
 * The cover image: lowest position, then lowest id (same order as the detail page gallery).
 * Does not mutate the given array.
 */
export function coverImage(images: readonly ProductImage[]): ProductImage | null {
  const sorted = [...images].sort((a, b) => a.position - b.position || a.id - b.id);
  return sorted[0] ?? null;
}

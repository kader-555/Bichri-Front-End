/** ProductImageSerializer response. The serializer excludes the product field. */
export interface ProductImage {
  id: number;
  /** Image URL. */
  image: string;
  position: number;
}

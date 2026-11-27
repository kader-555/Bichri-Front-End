import type { Category } from './category.model';
import type { City } from './city.model';
import type { ProductImage } from './product-image.model';
import type { User } from './user.model';

/**
 * ProductSerializer response.
 * category_id and city_id are write-only request fields, so they are omitted here.
 */
export interface Product {
  id: number;
  title: string;
  /** Decimal string, for example "49.90". */
  price: string;
  description: string;
  is_available: boolean;
  /** YYYY-MM-DD. */
  created_at: string;
  seller: User;
  category: Category | null;
  city: City | null;
  images: ProductImage[];
}

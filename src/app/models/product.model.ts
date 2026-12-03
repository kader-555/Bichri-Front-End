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
  likes_count: number;
  /** false when logged out. */
  is_liked: boolean;
}

/** Body for POST /products/list/ and PATCH /products/<id>/. */
export interface ProductPayload {
  title: string;
  /** DRF accepts a number or a decimal string. */
  price: number | string;
  description: string;
  is_available: boolean;
  category_id: number;
  city_id: number;
}

/** Query filters for GET /products/list/. All optional. */
export interface ProductFilters {
  seller?: number;
  category?: number;
  city?: number;
  is_available?: boolean;
  min_price?: number;
  max_price?: number;
  search?: string;
  /** e.g. "price", "-price", "-created_at" */
  ordering?: string;
    /** Page number, starts at 1. */
  page?: number;
  /** Items per page (backend max 100). */
  page_size?: number;
}

/** Response of POST / DELETE /products/<id>/like/. */
export interface LikeState {
  is_liked: boolean;
  likes_count: number;
}

/** GET /products/price-range/ */
export interface PriceRange {
  min: number;
  max: number;
}

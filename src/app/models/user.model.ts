import type { Rating } from './rating.model';

/** UserSerializer response. Includes only fields exposed by the API. */
export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  whatsapp_number: string | null;
  /** YYYY-MM-DD. */
  date_joined: string;
  /** Image URL, or null when no profile image is set. */
  image: string | null;
  ratings_given: Rating[];
  ratings_received: Rating[];
}

/** GET /accounts/users/<id>/: the public profile with its totals. */
export interface SellerProfile extends User {
  likes_received: number;
  products_count: number;
}

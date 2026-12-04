/** Seller shown on a banner chip. Only public fields (no phone numbers). */
export interface PromotionSeller {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  /** Profile image URL, or null. */
  image: string | null;
}

/** GET /promotions/: one paid banner ("عرض مميز"). */
export interface Promotion {
  id: number;
  /** Desktop banner, 3:1. */
  image: string;
  /** Phone banner, 4:3, or null (then `image` is used). */
  mobile_image: string | null;
  button_text: string;
  seller: PromotionSeller;
}

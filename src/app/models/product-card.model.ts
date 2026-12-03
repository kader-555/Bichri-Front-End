
import type { Product } from './product.model';


export interface ProductCard {
  id: number;
  title: string;
  price: number;
  imgSrc: string;
  nbLikes: number;
  isLiked: boolean;
  sellerId: number;
}

/** Converts an API Product into the small object product-card displays. */
export function toProductCard(product: Product): ProductCard {
  return {
    id: product.id,
    title: product.title,
    price: Number(product.price),
    imgSrc: product.images[0]?.image ?? '',
    nbLikes: product.likes_count,
    isLiked: product.is_liked,
    sellerId: product.seller.id,
  };
}
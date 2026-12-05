import { toProductCard } from './product-card.model';
import type { Product } from './product.model';
import type { ProductImage } from './product-image.model';

function product(images: ProductImage[]): Product {
  return {
    id: 1,
    title: 'هاتف',
    price: '1500.00',
    description: '',
    is_available: true,
    created_at: '2026-01-15',
    seller: { id: 7 } as Product['seller'],
    category: null,
    city: null,
    images,
    likes_count: 3,
    is_liked: false,
  };
}

describe('toProductCard', () => {
  it('uses the image with the lowest position as the cover', () => {
    const card = toProductCard(
      product([
        { id: 10, image: 'b.jpg', position: 2 },
        { id: 11, image: 'a.jpg', position: 0 },
        { id: 12, image: 'c.jpg', position: 1 },
      ]),
    );
    expect(card.imgSrc).toBe('a.jpg');
  });

  it('breaks a position tie with the lowest id', () => {
    const card = toProductCard(
      product([
        { id: 21, image: 'second.jpg', position: 0 },
        { id: 20, image: 'first.jpg', position: 0 },
      ]),
    );
    expect(card.imgSrc).toBe('first.jpg');
  });

  it('does not reorder the product images', () => {
    const images = [
      { id: 2, image: 'b.jpg', position: 1 },
      { id: 1, image: 'a.jpg', position: 0 },
    ];
    toProductCard(product(images));
    expect(images.map((i) => i.id)).toEqual([2, 1]);
  });

  it('returns an empty image when there are no images', () => {
    expect(toProductCard(product([])).imgSrc).toBe('');
  });

  it('maps the other fields', () => {
    const card = toProductCard(product([]));
    expect(card).toMatchObject({ id: 1, title: 'هاتف', price: 1500, nbLikes: 3, isLiked: false, sellerId: 7 });
  });
});

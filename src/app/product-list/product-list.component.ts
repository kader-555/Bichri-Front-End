import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';
import type { ProductCard } from '../models';

@Component({
  selector: 'product-list',
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  private productService = inject(ProductService);
  private auth = inject(AuthService);

  readonly products = signal<ProductCard[]>([]);

  /** Changes only on login / logout, not when other user fields change. */
  private userId = computed(() => this.auth.currentUser()?.id ?? null);

  constructor() {
    // Load now, and again on login / logout: is_liked depends on who is asking.
    effect(() => {
      this.userId();
      untracked(() => this.load());
    });
  }

  private load(): void {
    this.productService.getProducts().subscribe({
      next: (page) => {
        this.products.set(
          page.results.map((product) => ({
            id: product.id,
            title: product.title,
            price: Number(product.price),
            imgSrc: product.images[0]?.image ?? '',
            nbLikes: product.likes_count,
            isLiked: product.is_liked,
          })),
        );
      },
      error: (error) => {
        console.error('Failed to load products', error);
      },
    });
  }
}
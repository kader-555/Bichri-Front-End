import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';
import { toProductCard , type ProductCard } from '../models';

/** Fills whole rows at 6, 4, 3 and 2 columns. */
const PRODUCT_COUNT = 12;

@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  private productService = inject(ProductService);
  private auth = inject(AuthService);

  readonly products = signal<ProductCard[]>([]);
  readonly loadFailed = signal(false);
  readonly loading = signal(true);
  readonly skeletons = Array.from({ length: PRODUCT_COUNT }, (_, i) => i);

  /** Changes only on login / logout, not when other user fields change. */
  private userId = computed(() => this.auth.currentUser()?.id ?? null);

  constructor() {
    // Load now, and again on login / logout: is_liked depends on who is asking.
    effect(() => {
      this.userId();
      untracked(() => this.load());
    });
  }

  /** Public so the retry button can call it. */
  load(): void {
    this.loadFailed.set(false);
    // Show the grey cards only when there is nothing on screen yet (not after login).
    this.loading.set(this.products().length === 0);
    // Newest first is the API's default order. Sold items are left out.
    this.productService.getProducts({ is_available: true, page_size: PRODUCT_COUNT }).subscribe({
      next: (page) => {
        this.products.set(page.results.map(toProductCard));
        this.loading.set(false);
      },
      error: () => {
        this.loadFailed.set(true);
        this.loading.set(false);
      },
    });
  }
}
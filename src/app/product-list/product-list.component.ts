import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';
import { toProductCard , type ProductCard } from '../models';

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
    this.productService.getProducts().subscribe({
      next: (page) => this.products.set(page.results.map(toProductCard)),
      error: () => this.loadFailed.set(true),
    });
  }
}
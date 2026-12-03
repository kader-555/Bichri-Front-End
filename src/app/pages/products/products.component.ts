import { Component, computed, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap, tap } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { ProductCardComponent } from '../../product-card/product-card.component';
import { FilterBarComponent } from './filter-bar/filter-bar.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { PAGE_SIZE, readFilters } from './product-query';
import { toProductCard, type Category, type City, type PriceRange, type ProductCard, type ProductFilters } from '../../models';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent, FilterBarComponent, EmptyStateComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private scroller = inject(ViewportScroller);
  private productService = inject(ProductService);
  private auth = inject(AuthService);

  readonly categories = signal<Category[]>([]);
  readonly cities = signal<City[]>([]);
  readonly priceRange = signal<PriceRange | null>(null);
  readonly products = signal<ProductCard[]>([]);
  readonly count = signal(0);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  /** The URL query params as a signal. */
  private readonly queryParams = toSignal(this.route.queryParamMap, { requireSync: true });

  readonly filters = computed(() => readFilters(this.queryParams()));
  readonly page = computed(() => this.filters().page ?? 1);
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.count() / PAGE_SIZE)));

  /** Reload on login/logout too: is_liked depends on who is asking. */
  private readonly userId = computed(() => this.auth.currentUser()?.id ?? null);

  constructor() {
    this.productService.getCategories().pipe(takeUntilDestroyed())
      .subscribe({ next: (c) => this.categories.set(c), error: () => this.categories.set([]) });
    this.productService.getCities().pipe(takeUntilDestroyed())
      .subscribe({ next: (c) => this.cities.set(c), error: () => this.cities.set([]) });
    this.productService.getPriceRange().pipe(takeUntilDestroyed())
      .subscribe({ next: (r) => this.priceRange.set(r), error: () => this.priceRange.set(null) });

    toObservable(computed(() => ({ filters: this.filters(), userId: this.userId() })))
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.errorMessage.set('');
        }),
        switchMap(({ filters }) =>
          this.productService.getProducts({ ...filters, page_size: PAGE_SIZE }).pipe(
            catchError(() => {
              this.errorMessage.set('تعذّر تحميل المنتجات');
              return of(null);
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((page) => {
        this.products.set(page ? page.results.map(toProductCard) : []);
        this.count.set(page?.count ?? 0);
        this.loading.set(false);
      });
  }

  /** Any filter change: write it into the URL and go back to page 1. */
  updateFilters(changes: Partial<ProductFilters>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ...changes, page: undefined },
      queryParamsHandling: 'merge',
    });
  }

  clearFilters(): void {
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }

  goToPage(page: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page > 1 ? page : undefined },
      queryParamsHandling: 'merge',
    });
    this.scroller.scrollToPosition([0, 0]);
  }
}
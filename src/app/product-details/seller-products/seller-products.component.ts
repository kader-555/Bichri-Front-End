import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { ProductCardComponent } from '../../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { toProductCard, type Product, type ProductCard } from '../../models';

const MAX_PRODUCTS = 6;

/** Other available products of the same seller. Shows nothing when there are none. */
@Component({
  selector: 'app-seller-products',
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './seller-products.component.html',
  styleUrl: './seller-products.component.css',
})
export class SellerProductsComponent {
  private readonly productService = inject(ProductService);

  /** The product being viewed: it is left out of the list. */
  readonly product = input.required<Product>();

  readonly sellerId = computed(() => this.product().seller.id);
  private readonly request = computed(
    () => ({ seller: this.sellerId(), productId: this.product().id }),
    { equal: (a, b) => a.seller === b.seller && a.productId === b.productId },
  );

  readonly products = toSignal(
    toObservable(this.request).pipe(
      switchMap(({ seller, productId }) =>
        this.productService
          // One extra, because the current product may be in the results.
          .getProducts({ seller, is_available: true, page_size: MAX_PRODUCTS + 1 })
          .pipe(
            map((page) =>
              page.results
                .filter((p) => p.id !== productId)
                .slice(0, MAX_PRODUCTS)
                .map(toProductCard),
            ),
            catchError(() => of<ProductCard[]>([])), // optional section: hide it on error
            startWith<ProductCard[]>([]),
          ),
      ),
    ),
    { initialValue: [] as ProductCard[] },
  );
}

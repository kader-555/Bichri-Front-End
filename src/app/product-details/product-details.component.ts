import { 
  Component,
  DestroyRef,
  OnInit,
  inject,
  computed,
  signal
  } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { BehaviorSubject,catchError,combineLatest,finalize,of,switchMap } from 'rxjs';
import { ImagesComponent } from './images/images.component';
import { CategoryPathComponent } from './category-path/category-path.component';
import { ContentComponent } from './content/content.component';
import { BuyComponent } from './buy/buy.component';
import { SellerProductsComponent } from './seller-products/seller-products.component';
import { ProductService } from '../services/product.service';
import { EmptyStateComponent } from '../shared/empty-state/empty-state.component';

import type { Category,Product } from '../models';

@Component({
  selector: 'app-product-details',
  imports: [
    ImagesComponent,
    CategoryPathComponent,
    ContentComponent,
    BuyComponent,
    SellerProductsComponent,
    EmptyStateComponent,
    RouterLink,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit{
  readonly product = signal<Product | null>(null);
  readonly categories = signal<Category[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');
  /** The product doesn't exist (404) or the id in the URL is invalid. */
  readonly notFound = signal(false);

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** The logged-in user is the seller of this product. */
  readonly isOwner = computed(() => {
    const product = this.product();
    const user = this.auth.currentUser();
    return !!product && !!user && product.seller.id === user.id;
  });

  readonly ownerBusy = signal(false);
  readonly ownerError = signal('');

  /** Emits again when the user asks to reload after an error. */
  private readonly reload$ = new BehaviorSubject<void>(undefined);

  private readonly destroyRef = inject(DestroyRef);
  private readonly title = inject(Title);

  constructor(
    private readonly route : ActivatedRoute,
    private readonly productService : ProductService,
  ){}
  ngOnInit(): void {
    this.productService
      .getCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
          next : (categories) => this.categories.set(categories),
          error : () => this.categories.set([]),
      });
    combineLatest([this.route.paramMap, this.reload$])
      .pipe(
          switchMap(([params]) => {
            const id = Number(params.get('id'));

            this.loading.set(true);
            this.product.set(null);
            this.errorMessage.set('');
            this.notFound.set(false);

            if(!Number.isInteger(id) || id<=0){
              this.notFound.set(true);
              this.loading.set(false);
              return of(null);
            }

            return this.productService.getProduct(id).pipe(
              catchError((error : HttpErrorResponse) =>{
                if (error.status === 404) {
                  this.notFound.set(true);
                } else {
                  this.errorMessage.set('تعذّر تحميل المنتج');
                }
                return of(null)
              }),
              finalize(() => this.loading.set(false)),
            );
          }),
          takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((product) => {
        this.product.set(product);
        this.updateTitle(product);
      });
  }

  /** "Try again" button of the error state. */
  retry(): void {
    this.reload$.next();
  }

  /** "<product title> | Bichri", or a fallback when the product could not be shown. */
  private updateTitle(product: Product | null): void {
    if (product) this.title.setTitle(`${product.title} | Bichri`);
    else if (this.notFound()) this.title.setTitle('المنتج غير موجود | Bichri');
    else this.title.setTitle('Bichri');
  }

    onToggleAvailability(): void {
    const product = this.product();
    if (!product) return;

    this.ownerBusy.set(true);
    this.ownerError.set('');

    this.productService
      .updateProduct(product.id, { is_available: !product.is_available })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updated) => {
          this.product.set(updated);
          this.ownerBusy.set(false);
        },
        error: () => {
          this.ownerError.set('تعذّر تحديث الإعلان');
          this.ownerBusy.set(false);
        },
      });
  }

  onDelete(): void {
    const product = this.product();
    if (!product) return;

    this.ownerBusy.set(true);
    this.ownerError.set('');

    this.productService
      .deleteProduct(product.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.router.navigate(['/my-products']),
        error: () => {
          this.ownerError.set('تعذّر حذف الإعلان');
          this.ownerBusy.set(false);
        },
      });
  }
}
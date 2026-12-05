import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, finalize, of, switchMap } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal.service';
import { SellerService } from '../../services/seller.service';
import { RatingComponent } from '../../rating/rating.component';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../product-card/product-card.component';
import { toProductCard, type ProductCard, type Rating, type SellerProfile } from '../../models';
import { parseApiDate } from '../../shared/date';

/** UI texts (kept together so they are easy to extract for translation later). */
const TEXT = {
  loading: 'جارٍ التحميل…',
  notFound: 'لم يتم العثور على هذا البائع.',
  backHome: 'العودة إلى الرئيسية',
  memberSince: 'عضو منذ',
  noRatings: 'لا توجد تقييمات بعد',
  rateTitle: 'قيّم البائع',
  alreadyRated: 'لقد قمت بتقييم هذا البائع. شكرًا لك!',
  loginToRate: 'سجّل الدخول لتتمكن من تقييم هذا البائع وكتابة تعليق.',
  login: 'تسجيل الدخول',
  starsLabel: 'عدد النجوم',
  commentLabel: 'تعليقك (اختياري)',
  sending: 'جارٍ الإرسال…',
  submitRating: 'إرسال التقييم',
  reviewsTitle: 'التقييمات والتعليقات',
  noReviews: 'لا توجد تعليقات بعد. كن أول من يقيّم هذا البائع.',
  statProducts: 'الإعلانات',
  statLikes: 'الإعجابات',
  statRating: 'التقييم',
  productsTitle: 'إعلانات البائع',
  noProducts: 'لا توجد إعلانات لهذا البائع بعد.',
  onlyAvailable: 'المتاحة فقط',
  errors: {
    score: 'اختر عدد النجوم أولًا.',
    network: 'تعذّر الاتصال بالخادم، تحقق من الاتصال.',
    session: 'انتهت الجلسة، سجّل الدخول مجددًا.',
    notFound: 'لم يتم العثور على هذا البائع.',
    generic: 'حدث خطأ، حاول مرة أخرى.',
  },
} as const;

const DEFAULT_AVATAR = '/images/avatar.png';

@Component({
  selector: 'app-seller',
  imports: [ReactiveFormsModule, RouterLink, RatingComponent, ProductCardComponent],
  templateUrl: './seller.component.html',
  styleUrl: './seller.component.css',
})
export class SellerComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sellerService = inject(SellerService);
  private readonly auth = inject(AuthService);
  private readonly authModal = inject(AuthModalService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly productService = inject(ProductService);

  readonly text = TEXT;
  readonly defaultAvatar = DEFAULT_AVATAR;
  readonly stars = [1, 2, 3, 4, 5];

  readonly seller = signal<SellerProfile | null>(null);
  readonly products = signal<ProductCard[]>([]);
  readonly onlyAvailable = signal(false);
  readonly loading = signal(true);
  readonly notFound = signal(false);
  readonly loadError = signal<string | null>(null);

  readonly currentUser = this.auth.currentUser;
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  /** The logged-in user is looking at their own profile: no rating form. */
  readonly isOwnProfile = computed(() => {
    const seller = this.seller();
    const me = this.currentUser();
    return !!seller && !!me && seller.id === me.id;
  });

  /** The logged-in user has already rated this seller (one rating per pair). */
  readonly myRating = computed<Rating | null>(() => {
    const seller = this.seller();
    const me = this.currentUser();
    if (!seller || !me) return null;
    return seller.ratings_received.find((r) => r.reviewer_id === me.id) ?? null;
  });

  readonly canRate = computed(
    () => !!this.seller() && this.isLoggedIn() && !this.isOwnProfile() && !this.myRating(),
  );

  /** Newest first. */
  readonly reviews = computed(() =>
    [...(this.seller()?.ratings_received ?? [])].sort((a, b) => b.created.localeCompare(a.created)),
  );

  readonly reviewCount = computed(() => this.seller()?.ratings_received.length ?? 0);

  readonly averageRating = computed(() => {
    const ratings = this.seller()?.ratings_received ?? [];
    if (ratings.length === 0) return 0;
    return ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length;
  });

  readonly sellerName = computed(() => {
    const seller = this.seller();
    if (!seller) return '';
    return [seller.first_name, seller.last_name].filter(Boolean).join(' ') || seller.username;
  });

  // ----- Rating form -----
  readonly form = this.fb.group({ comment: [''] });
  readonly score = signal(0);
  readonly hoverScore = signal(0);
  readonly saving = signal(false);
  readonly formError = signal<string | null>(null);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const id = Number(params.get('id'));
          this.loading.set(true);
          this.notFound.set(false);
          this.loadError.set(null);
          this.seller.set(null);
          this.products.set([]);
          this.onlyAvailable.set(false);
          this.resetForm();

          if (!Number.isInteger(id) || id <= 0) {
            this.notFound.set(true);
            this.loading.set(false);
            return of(null);
          }

          return this.sellerService.getSeller(id).pipe(
            catchError((err: HttpErrorResponse) => {
              if (err.status === 404) this.notFound.set(true);
              else this.loadError.set(messageFor(err));
              return of(null);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe((seller) => {
        this.seller.set(seller);
        if (seller) this.loadProducts(seller.id);
      });
  }

  toggleAvailable(): void {
    this.onlyAvailable.update((v) => !v);
    const s = this.seller();
    if (s) this.loadProducts(s.id);
  }

  private loadProducts(sellerId: number): void {
    this.productService
      .getProducts({
        seller: sellerId,
        page_size: 100,
        is_available: this.onlyAvailable() ? true : undefined,
      })
      .subscribe({
        next: (page) => this.products.set(page.results.map(toProductCard)),
        error: () => this.products.set([]),
      });
  }

  /**
   * Arrow keys on the star picker (radio group, roving tabindex).
   * The page is RTL, so Left moves to the next (higher) star, like Up.
   */
  onStarKeydown(event: KeyboardEvent): void {
    const current = this.score(); // 0 = nothing picked yet: any arrow picks 1 star
    let next: number;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        next = Math.min(current + 1, this.stars.length);
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        next = Math.max(current - 1, 1);
        break;
      case 'Home':
        next = 1;
        break;
      case 'End':
        next = this.stars.length;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.setScore(next);
    const group = (event.currentTarget as HTMLElement).parentElement;
    group?.querySelectorAll<HTMLElement>('.star-btn')[next - 1]?.focus();
  }

  setScore(value: number): void {
    this.score.set(value);
    this.formError.set(null);
  }

  starClass(value: number, current: number): string {
    return value <= current ? 'bi-star-fill' : 'bi-star';
  }

  openLogin(): void {
    this.authModal.open('login', this.router.url);
  }

  submit(): void {
    const seller = this.seller();
    if (!seller || !this.canRate() || this.saving()) return;

    if (this.score() < 1) {
      this.formError.set(TEXT.errors.score);
      return;
    }

    this.saving.set(true);
    this.formError.set(null);
    const comment = this.form.controls.comment.value.trim();

    // After saving, reload the seller so the new rating shows up in the list.
    this.sellerService
      .rate(seller.id, this.score(), comment)
      .pipe(switchMap(() => this.sellerService.getSeller(seller.id)))
      .subscribe({
        next: (fresh) => {
          this.seller.set(fresh);
          this.saving.set(false);
          this.resetForm();
        },
        error: (err: HttpErrorResponse) => {
          this.saving.set(false);
          this.formError.set(messageFor(err));
        },
      });
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(parseApiDate(value));
  }

  get joinDate(): string {
    const joined = this.seller()?.date_joined;
    return joined ? this.formatDate(joined) : '—';
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(DEFAULT_AVATAR)) img.src = DEFAULT_AVATAR;
  }

  private resetForm(): void {
    this.form.reset({ comment: '' });
    this.score.set(0);
    this.hoverScore.set(0);
  }
}

/** First DRF field message (for example, "already rated"), or a general message. */
function messageFor(err: HttpErrorResponse): string {
  if (err.status === 0) return TEXT.errors.network;
  if (err.status === 401) return TEXT.errors.session;
  if (err.status === 404) return TEXT.errors.notFound;
  if (err.status === 400 && err.error && typeof err.error === 'object') {
    const first = Object.values(err.error as Record<string, unknown>)[0];
    const message = Array.isArray(first) ? first[0] : first;
    if (typeof message === 'string') return message;
  }
  return TEXT.errors.generic;
}

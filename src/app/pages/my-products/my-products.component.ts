import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription, forkJoin, map } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import type { Paginated, Product, ProductFilters } from '../../models';
import { coverImage } from '../../models';
import { parseApiDate } from '../../shared/date';

type Tab = 'all' | 'available' | 'sold';
type TabCounts = Record<Tab, number>;

@Component({
  selector: 'app-my-products',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './my-products.component.html',
  styleUrl: './my-products.component.css',
})
export class MyProductsComponent {
  private productService = inject(ProductService);
  protected auth = inject(AuthService);
  private destroyRef = inject(DestroyRef);

  readonly placeholderImage = '/images/image_placeholder.png';
  readonly defaultAvatar = '/images/avatar.png';
  readonly tabs: { id: Tab; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'available', label: 'المتاحة' },
    { id: 'sold', label: 'المباعة' },
  ];

  tab = signal<Tab>('all');
  products = signal<Product[]>([]);
  counts = signal<TabCounts>({ all: 0, available: 0, sold: 0 });
  hasMore = signal(false);
  loading = signal(true);
  loadingMore = signal(false);
  error = signal<string | null>(null);

  /** Row whose ⋮ menu is open. */
  openMenuId = signal<number | null>(null);
  /** Row showing the "delete?" confirmation. */
  confirmDeleteId = signal<number | null>(null);
  /** Row with a request in progress (its buttons are disabled). */
  busyId = signal<number | null>(null);

  // ---------- Profile card ----------

  user = this.auth.currentUser;

  fullName = computed(() => {
    const u = this.user();
    const name = `${u?.first_name ?? ''} ${u?.last_name ?? ''}`.trim();
    return name || u?.username || '';
  });

  avatarUrl = computed(() => this.user()?.image || this.defaultAvatar);

  likesLabel = computed(() => compactNumber(this.user()?.likes_received ?? 0));

  memberSince = computed(() => {
    const joined = this.user()?.date_joined;
    return joined ? memberSinceLabel(joined) : '—';
  });

  emptyMessage = computed(() => {
    switch (this.tab()) {
      case 'available': return 'لا توجد إعلانات متاحة حاليًا';
      case 'sold': return 'لم تُحدّد أي إعلان كمُباع بعد';
      default: return 'لم تنشر أي إعلان بعد';
    }
  });

  private page = 1;
  private loadSub?: Subscription;

  constructor() {
    this.load();
    this.loadCounts();
  }

  // ---------- Loading ----------

  selectTab(tab: Tab): void {
    if (tab === this.tab()) return;
    this.tab.set(tab);
    this.confirmDeleteId.set(null);
    this.load();
  }

  load(): void {
    this.loadSub?.unsubscribe(); // cancel the previous tab's request if it's still running
    this.page = 1;
    this.loading.set(true);
    this.error.set(null);

    this.loadSub = this.productService
      .getProducts(this.filters(1))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.products.set(res.results);
          this.applyPageInfo(res);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('تعذّر تحميل إعلاناتك');
          this.loading.set(false);
        },
      });
  }

  loadMore(): void {
    this.loadingMore.set(true);

    this.productService
      .getProducts(this.filters(this.page + 1))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.page++;
          this.products.update((list) => [...list, ...res.results]);
          this.applyPageInfo(res);
          this.loadingMore.set(false);
        },
        error: () => {
          this.error.set('تعذّر تحميل المزيد');
          this.loadingMore.set(false);
        },
      });
  }

  /** The 3 tab counts: 3 tiny requests (1 item each), we only read `count`. */
  private loadCounts(): void {
    const seller = this.user()?.id;
    const countOf = (is_available?: boolean) =>
      this.productService
        .getProducts({ seller, is_available, page_size: 1 })
        .pipe(map((res) => res.count));

    forkJoin({ all: countOf(), available: countOf(true), sold: countOf(false) })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (counts) => this.counts.set(counts),
        error: () => {}, // counts are a bonus: the list still works without them
      });
  }

  private filters(page: number): ProductFilters {
    const tab = this.tab();
    return {
      seller: this.user()?.id,
      page,
      is_available: tab === 'all' ? undefined : tab === 'available',
    };
  }

  private applyPageInfo(res: Paginated<Product>): void {
    this.hasMore.set(res.next !== null);
    this.counts.update((c) => ({ ...c, [this.tab()]: res.count }));
  }

  // ---------- ⋮ menu ----------

  toggleMenu(id: number, event: Event): void {
    event.stopPropagation(); // otherwise the document click below closes it immediately
    this.openMenuId.update((current) => (current === id ? null : id));
  }

  @HostListener('document:click')
  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.openMenuId.set(null);
  }

  // ---------- Row actions ----------

  toggleAvailability(product: Product): void {
    this.busyId.set(product.id);
    this.error.set(null);
    const wasAvailable = product.is_available;

    this.productService
      .updateProduct(product.id, { is_available: !wasAvailable })
      .subscribe({
        next: (updated) => {
          this.busyId.set(null);
          this.counts.update((c) => ({
            ...c,
            available: c.available + (wasAvailable ? -1 : 1),
            sold: c.sold + (wasAvailable ? 1 : -1),
          }));
          // In "available" or "sold" the row no longer belongs to this tab.
          if (this.tab() === 'all') this.replaceInList(updated);
          else this.removeFromList(product.id);
        },
        error: () => {
          this.busyId.set(null);
          this.error.set('تعذّر تحديث الإعلان');
        },
      });
  }

  askDelete(id: number): void {
    this.confirmDeleteId.set(id);
  }

  cancelDelete(): void {
    this.confirmDeleteId.set(null);
  }

  confirmDelete(product: Product): void {
    this.busyId.set(product.id);
    this.error.set(null);

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.busyId.set(null);
        this.confirmDeleteId.set(null);
        this.removeFromList(product.id);
        this.counts.update((c) => ({
          all: c.all - 1,
          available: c.available - (product.is_available ? 1 : 0),
          sold: c.sold - (product.is_available ? 0 : 1),
        }));
      },
      error: () => {
        this.busyId.set(null);
        this.error.set('تعذّر حذف الإعلان');
      },
    });
  }

  private replaceInList(updated: Product): void {
    this.products.update((list) => list.map((p) => (p.id === updated.id ? updated : p)));
  }

  private removeFromList(id: number): void {
    this.products.update((list) => list.filter((p) => p.id !== id));
  }

  // ---------- Template helpers ----------

  coverOf(product: Product): string {
    return coverImage(product.images)?.image ?? this.placeholderImage;
  }

  onImageError(event: Event, fallback: string): void {
    const img = event.target as HTMLImageElement;
    if (img.getAttribute('src') !== fallback) img.src = fallback;
  }
}

// ---------- Helpers (outside the class: they don't need `this`) ----------

/** 1200 → "1.2K", 32000 → "32K". */
function compactNumber(n: number): string {
  return new Intl.NumberFormat('ar-u-nu-latn', { notation: 'compact' }).format(n);
}

/** "2026-01-15" → "شهرين", "عام", "عامين", "3 أعوام"... */
function memberSinceLabel(dateJoined: string): string {
  const days = (Date.now() - parseApiDate(dateJoined).getTime()) / 86_400_000;
  const months = Math.floor(days / 30.44);

  if (months < 1) return 'أقل من شهر';
  if (months < 12) {
    if (months === 1) return 'شهر';
    if (months === 2) return 'شهرين';
    return months <= 10 ? `${months} أشهر` : `${months} شهرًا`;
  }

  const years = Math.floor(months / 12);
  if (years === 1) return 'عام';
  if (years === 2) return 'عامين';
  return years <= 10 ? `${years} أعوام` : `${years} عامًا`;
}
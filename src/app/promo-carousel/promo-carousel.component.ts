import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  effect,
  inject,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { PromotionService } from '../services/promotion.service';
import { HERO_TEXT } from '../hero/hero.component';
import type { Promotion } from '../models';

/** UI texts (kept together so they are easy to extract for translation later). */
const TEXT = {
  title: 'عروض مميزة',
  promoted: 'مُروَّج',
  roleCarousel: 'عرض دوّار',
  roleSlide: 'شريحة',
  of: 'من',
  prev: 'العرض السابق',
  next: 'العرض التالي',
  goTo: 'الانتقال إلى العرض',
  pause: 'إيقاف التمرير التلقائي',
  play: 'تشغيل التمرير التلقائي',
  bannerAlt: 'عرض مميز من',
  sellerPage: 'صفحة البائع',
  brandLabel: 'بيشري',
  browse: 'تصفح المنتجات',
  publish: 'انشر منتجك',
  // Reused from the hero so the wording stays the same.
  badge: HERO_TEXT.badge,
  trustTitle: HERO_TEXT.trustTitle,
  trustText: HERO_TEXT.trustText,
} as const;

/** Time each slide stays before moving to the next one. */
const AUTOPLAY_MS = 5000;

const DEFAULT_AVATAR = '/images/avatar.png';

/** The Bichri slide (logged-out users only) or a paid banner. */
type Slide = { kind: 'brand'; key: string } | { kind: 'promo'; key: string; promo: Promotion };

@Component({
  selector: 'app-promo-carousel',
  imports: [RouterLink],
  templateUrl: './promo-carousel.component.html',
  styleUrl: './promo-carousel.component.css',
})
export class PromoCarouselComponent {
  private readonly promotionService = inject(PromotionService);
  private readonly auth = inject(AuthService);
  private readonly document = inject(DOCUMENT);

  readonly text = TEXT;
  readonly defaultAvatar = DEFAULT_AVATAR;

  /** Emits the number of paid slides once loaded (0 on error): the home page shows the hero when 0. */
  readonly loaded = output<number>();

  private readonly promotions = signal<Promotion[]>([]);
  readonly loading = signal(true);

  /** Logged-out: Bichri slide first, then the paid ones. Logged-in: paid slides only. */
  readonly slides = computed<Slide[]>(() => {
    const paid: Slide[] = this.promotions().map((promo) => ({ kind: 'promo', key: `p${promo.id}`, promo }));
    return this.auth.currentUser() ? paid : [{ kind: 'brand', key: 'brand' }, ...paid];
  });

  /** Hidden when there is no paid slide at all (the home page shows the hero instead). */
  readonly visible = computed(() => this.loading() || this.promotions().length > 0);

  readonly current = signal(0);

  // ----- Autoplay state -----
  /** The user's choice (pause/play button). Off by default with prefers-reduced-motion. */
  readonly autoplay = signal(true);
  private readonly hovered = signal(false);
  private readonly focused = signal(false);
  private readonly touching = signal(false);
  private readonly tabHidden = signal(false);
  private readonly reducedMotion = signal(false);
  /** Set after the first browser render: nothing moves during server rendering. */
  private readonly ready = signal(false);

  /** The carousel is actually moving right now. */
  readonly running = computed(
    () =>
      this.ready() &&
      this.autoplay() &&
      !this.hovered() &&
      !this.focused() &&
      !this.touching() &&
      !this.tabHidden() &&
      this.slides().length > 1,
  );

  private readonly track = viewChild<ElementRef<HTMLElement>>('track');

  constructor() {
    this.promotionService.getPromotions().subscribe({
      next: (list) => {
        this.promotions.set(list);
        this.loading.set(false);
        this.loaded.emit(list.length);
      },
      error: () => {
        this.loading.set(false);
        this.loaded.emit(0);
      },
    });

    // One countdown per slide: restarted on every slide change, stopped when paused.
    effect((onCleanup) => {
      if (!this.running()) return;
      this.current();
      const id = setTimeout(() => this.next(), AUTOPLAY_MS);
      onCleanup(() => clearTimeout(id));
    });

    // Browser only: back to the first slide when the list changes (for example after login).
    afterRenderEffect(() => {
      this.slides();
      untracked(() => {
        const el = this.track()?.nativeElement;
        if (el) el.scrollLeft = 0;
        this.current.set(0);
      });
    });

    // Browser only: tab visibility and reduced-motion preference.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const doc = this.document;
      const onVisibility = () => this.tabHidden.set(doc.hidden);
      onVisibility();
      doc.addEventListener('visibilitychange', onVisibility);

      const motion = doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)');
      const onMotion = () => {
        this.reducedMotion.set(!!motion?.matches);
        if (motion?.matches) this.autoplay.set(false);
      };
      onMotion();
      motion?.addEventListener('change', onMotion);

      this.ready.set(true);
      destroyRef.onDestroy(() => {
        doc.removeEventListener('visibilitychange', onVisibility);
        motion?.removeEventListener('change', onMotion);
      });
    });
  }

  // ----- Navigation -----
  next(): void {
    this.goTo(this.current() + 1);
  }

  prev(): void {
    this.goTo(this.current() - 1);
  }

  /** Scroll to a slide (wraps around at both ends). */
  goTo(index: number): void {
    const el = this.track()?.nativeElement;
    const count = this.slides().length;
    if (!el || count === 0) return;
    const target = (index + count) % count;
    // In RTL, scrollLeft goes from 0 (first slide) to negative values.
    const direction = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollTo({
      left: direction * target * el.clientWidth,
      behavior: this.reducedMotion() ? 'instant' : 'smooth',
    });
    this.current.set(target);
  }

  /** Swipe or scroll: the visible slide is the one closest to the start. */
  onScroll(): void {
    const el = this.track()?.nativeElement;
    if (!el || el.clientWidth === 0) return;
    const index = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    if (index !== this.current()) this.current.set(index);
  }

  toggleAutoplay(): void {
    this.autoplay.update((on) => !on);
  }

  // ----- Pause triggers -----
  setHovered(value: boolean): void {
    this.hovered.set(value);
  }

  setTouching(value: boolean): void {
    this.touching.set(value);
  }

  onFocusIn(): void {
    this.focused.set(true);
  }

  /** Focus left the carousel (not just moved between two of its buttons). */
  onFocusOut(event: FocusEvent): void {
    const root = event.currentTarget as HTMLElement;
    if (!root.contains(event.relatedTarget as Node | null)) this.focused.set(false);
  }

  // ----- Helpers -----
  sellerName(promo: Promotion): string {
    const s = promo.seller;
    return [s.first_name, s.last_name].filter(Boolean).join(' ') || s.username;
  }

  slideLabel(index: number): string {
    return `${index + 1} ${TEXT.of} ${this.slides().length}`;
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(DEFAULT_AVATAR)) img.src = DEFAULT_AVATAR;
  }
}

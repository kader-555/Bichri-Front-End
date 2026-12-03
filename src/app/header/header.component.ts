import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { AuthModalService } from '../services/auth-modal.service';
import { ConfirmService } from '../services/confirm.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class HeaderComponent {
  protected auth = inject(AuthService);
  protected modal = inject(AuthModalService);
  private confirm = inject(ConfirmService);
  private router = inject(Router);

  /** Current URL, updated after every navigation. */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  /** The ?search= value in the URL, shown in the header input. */
  readonly currentSearch = computed(
    () => this.router.parseUrl(this.url()).queryParams['search'] ?? '',
  );

  onSearch(event: Event, term: string): void {
    event.preventDefault(); // stop the browser from reloading the page
    this.router.navigate(['/products'], {
      queryParams: { search: term.trim() || undefined, page: undefined },
      queryParamsHandling: 'merge',
    });
  }
  displayName = computed(() => {
    const user = this.auth.currentUser();
    return user?.first_name || user?.username || '';
  });

  readonly defaultAvatar = '/images/avatar.png';

  avatarUrl = computed(() => this.auth.currentUser()?.image || this.defaultAvatar);

  /** "First Last", or the username if both are empty. */
  fullName = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return '';
    return [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username;
  });

  // ----- User menu -----
  readonly menuOpen = signal(false);
  private readonly userMenu = viewChild<ElementRef<HTMLElement>>('userMenu');

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** A click anywhere outside the menu closes it. */
  onDocumentClick(event: MouseEvent): void {
    if (!this.menuOpen()) return;
    const menu = this.userMenu()?.nativeElement;
    if (menu && !menu.contains(event.target as Node)) this.closeMenu();
  }

  onAvatarError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(this.defaultAvatar)) {
      img.src = this.defaultAvatar;
    }
  }

  async logout(): Promise<void> {
    this.closeMenu();
    const ok = await this.confirm.ask({
      title: 'تسجيل الخروج',
      message: 'هل تريد تسجيل الخروج من حسابك؟',
      confirmText: 'خروج',
      cancelText: 'إلغاء',
      icon: 'box-arrow-left',
    });
    if (ok) this.auth.logout();
  }
}
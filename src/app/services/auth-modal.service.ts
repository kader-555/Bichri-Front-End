import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

export type AuthMode = 'login' | 'register';

/** Opens/closes the login-register popup from anywhere in the app. */
@Injectable({ providedIn: 'root' })
export class AuthModalService {
  private router = inject(Router);

  readonly mode = signal<AuthMode | null>(null);
  readonly isOpen = computed(() => this.mode() !== null);

  /** Where to go after a successful login/register (set by authGuard). */
  private returnUrl: string | null = null;

  open(mode: AuthMode, returnUrl: string | null = null): void {
    this.returnUrl = returnUrl;
    this.mode.set(mode);
  }

  /** Login <-> register, keeps returnUrl. */
  switchTo(mode: AuthMode): void {
    this.mode.set(mode);
  }

  close(): void {
    this.mode.set(null);
    this.returnUrl = null;
  }

  /** Called by login/register on success. */
  finish(): void {
    const url = this.returnUrl;
    this.close();
    if (url) this.router.navigateByUrl(url);
  }
}

import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, switchMap, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import type { LoginRequest, Me, RegisterRequest, TokenPair } from '../models';

const ACCESS_KEY = 'bichri_access';
const REFRESH_KEY = 'bichri_refresh';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly apiUrl = `${environment.apiUrl}/accounts`;

  /** The logged-in user, or null. */
  readonly currentUser = signal<Me | null>(null);
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  login(credentials: LoginRequest): Observable<Me> {
    return this.http.post<TokenPair>(`${this.apiUrl}/login/`, credentials).pipe(
      tap((tokens) => this.saveTokens(tokens)),
      switchMap(() => this.loadMe()),
    );
  }

  /** Register returns no tokens, so log in right after. */
  register(data: RegisterRequest): Observable<Me> {
    return this.http.post(`${this.apiUrl}/register/`, data).pipe(
      switchMap(() =>
        this.login({ username: data.username, password: data.password }),
      ),
    );
  }

  loadMe(): Observable<Me> {
    return this.http
      .get<Me>(`${this.apiUrl}/me/`)
      .pipe(tap((user) => this.currentUser.set(user)));
  }

  /** On app start: if a token is saved, load the user; if it fails, log out silently. */
  restoreSession(): Observable<Me | null> {
    if (!this.getAccessToken()) {
      return of(null);
    }
    return this.loadMe().pipe(
      catchError(() => {
        this.clearTokens();
        return of(null);
      }),
    );
  }

  refreshAccessToken(): Observable<string> {
    return this.http
      .post<{ access: string }>(`${this.apiUrl}/token/refresh/`, {
        refresh: this.getRefreshToken(),
      })
      .pipe(
        map(({ access }) => {
          this.setItem(ACCESS_KEY, access);
          return access;
        }),
      );
  }

  logout(): void {
    this.clearTokens();
    this.currentUser.set(null);
    this.router.navigateByUrl('/login');
  }

  getAccessToken(): string | null {
    return this.getItem(ACCESS_KEY);
  }

  getRefreshToken(): string | null {
    return this.getItem(REFRESH_KEY);
  }

  clearTokens(): void {
    this.removeItem(ACCESS_KEY);
    this.removeItem(REFRESH_KEY);
  }

  private saveTokens(tokens: TokenPair): void {
    this.setItem(ACCESS_KEY, tokens.access);
    this.setItem(REFRESH_KEY, tokens.refresh);
  }

  // localStorage only exists in the browser, not in the SSR server build.
  private getItem(key: string): string | null {
    return this.isBrowser ? localStorage.getItem(key) : null;
  }

  private setItem(key: string, value: string): void {
    if (this.isBrowser) localStorage.setItem(key, value);
  }

  private removeItem(key: string): void {
    if (this.isBrowser) localStorage.removeItem(key);
  }
}
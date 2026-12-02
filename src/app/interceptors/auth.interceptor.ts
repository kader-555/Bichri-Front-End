import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError,of, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/** Requests that must never carry a token. */
const NO_TOKEN_URLS = ['/accounts/login/', '/accounts/register/', '/accounts/token/refresh/'];

function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  if (NO_TOKEN_URLS.some((url) => req.url.includes(url))) {
    return next(req);
  }

  return next(withToken(req, auth.getAccessToken())).pipe(
    catchError((error: unknown) => {
      const isExpired =
        error instanceof HttpErrorResponse && error.status === 401;

      if (!isExpired || !auth.getRefreshToken()) {
        return throwError(() => error);
      }

      // Access token expired: get a new one, then replay the request.
      return auth.refreshAccessToken().pipe(
        catchError(() => {
          // Refresh token expired too: end the session, replay without a token.
          auth.clearTokens();
          auth.currentUser.set(null);
          return of(null);
        }),
        
        switchMap((newToken) => next(withToken(req, newToken))),
      );
    }),
  );
};
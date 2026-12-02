import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuthModalService } from '../services/auth-modal.service';

// Only logged-in users. Others get the login popup, then continue to the page.
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const modal = inject(AuthModalService);

  if (auth.isLoggedIn()) return true;

  modal.open('login', state.url);
  // First load (typed URL / refresh): no page to stay on, so show home under the popup.
  return router.navigated ? false : router.createUrlTree(['/']);
};

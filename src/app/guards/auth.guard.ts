import { inject } from '@angular/core';
import  { CanActivateFn , Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


// Only logged-in users. Others go to /login, then come back.

export const authGuard : CanActivateFn = (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router) ;

    if (auth.isLoggedIn()) {
        return true;
    }
    return router.createUrlTree(['/login'],{
        queryParams : { returnUrl : state.url },
    });
};


// Only logged-out users (login and register pages).
export const guestGuard : CanActivateFn = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    return auth.isLoggedIn() ? router.createUrlTree(['/']) : true;
}
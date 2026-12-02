import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { guestGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path : "", component : HomeComponent, title : "Bichri" },
    {path : "product/:id", component : ProductDetailsComponent},
    {
        path: 'register',
        loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent),
        canActivate: [guestGuard],
        title: 'إنشاء حساب - Bichri',
    },
        {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent),
        canActivate: [guestGuard],
        title: 'تسجيل الدخول - Bichri',
    },
    {path : "**", component : NotFoundComponent}
];

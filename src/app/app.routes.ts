import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { PublishComponent } from './pages/publish/publish.component';
import { authGuard } from './guards/auth.guard';
import { MyProductsComponent } from './pages/my-products/my-products.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { SellerComponent } from './pages/seller/seller.component';
import { MyPurchasesComponent } from './pages/my-purchases/my-purchases.component';

export const routes: Routes = [
    { path : "", component : HomeComponent, title : "Bichri" },
    {path : "product/:id", component : ProductDetailsComponent},
    { path: 'publish', component: PublishComponent, canActivate: [authGuard], title: 'نشر إعلان | Bichri' },
    { path: 'my-products', component: MyProductsComponent, canActivate: [authGuard], title: 'إعلاناتي | Bichri' },
    { path: 'my-purchases', component: MyPurchasesComponent, canActivate: [authGuard], title: 'مشترياتي | Bichri' },
    { path: 'product/:id/edit', component: PublishComponent, canActivate: [authGuard], title: 'تعديل الإعلان | Bichri' },
    { path: 'products', component: ProductsComponent, title: 'المنتجات | Bichri' },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard], title: 'الملف الشخصي | Bichri' },

    { path: 'seller/:id', component: SellerComponent, title: 'البائع | Bichri' },

    { path: 'help', loadChildren: () => import('./pages/help/help.routes').then((m) => m.HELP_ROUTES) },

        { path: '**', component: NotFoundComponent, title: 'الصفحة غير موجودة | Bichri' },
];

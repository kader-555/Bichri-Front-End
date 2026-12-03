import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { PublishComponent } from './pages/publish/publish.component';
import { authGuard } from './guards/auth.guard';
export const routes: Routes = [
    { path : "", component : HomeComponent, title : "Bichri" },
    {path : "product/:id", component : ProductDetailsComponent},
    { path: 'publish', component: PublishComponent, canActivate: [authGuard], title: 'نشر إعلان | Bichri' },
    {path : "**", component : NotFoundComponent}
];

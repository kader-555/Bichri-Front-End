import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
    { path : "", component : HomeComponent, title : "Bichri" },
    {path : "product/:id", component : ProductDetailsComponent},
    {path : "**", component : NotFoundComponent}
];

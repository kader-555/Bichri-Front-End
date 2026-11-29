import { Component } from '@angular/core';
import { ImagesComponent } from './images/images.component';
import { CategoryPathComponent } from './category-path/category-path.component';
import { ContentComponent } from './content/content.component';
import { BuyComponent } from './buy/buy.component';

@Component({
  selector: 'app-product-details',
  imports: [
    ImagesComponent,
    CategoryPathComponent,
    ContentComponent,
    BuyComponent,
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {}
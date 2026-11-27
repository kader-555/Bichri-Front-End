import { Component, Input } from '@angular/core';
import { LikeComponent } from '../like/like.component';
import { RouterLink } from '@angular/router';
import type { ProductCard } from '../models';

@Component({
  selector: 'product-card',
  imports: [LikeComponent, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input('product') product: ProductCard = {
    id: 1,
    title: 'سترة بيضاء',
    price: 4224,
    imgSrc: '/images/products/prorduct_01.png',
    nbLikes: 10,
  };
}

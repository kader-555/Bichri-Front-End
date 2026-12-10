import { Component,Input } from '@angular/core';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { LikeComponent } from '../../like/like.component';
import { formatApiDate } from '../../shared/date';
import { toProductCard, type Product, type ProductCard } from '../../models';

@Component({
  selector: 'app-content',
  imports: [UserProfileComponent, LikeComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.css',
})
export class ContentComponent {
    product!: Product;
    /** The shape the like button expects, built once per product. */
    card!: ProductCard;
    publishedOn = '';

    @Input({ required : true, alias: 'product' }) set productInput(product: Product) {
      this.product = product;
      this.card = toProductCard(product);
      this.publishedOn = formatApiDate(product.created_at);
    }
}

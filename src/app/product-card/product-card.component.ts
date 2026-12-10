import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LikeComponent } from '../like/like.component';
import { RouterLink } from '@angular/router';
import type { ProductCard } from '../models';

@Component({
  selector: 'app-product-card',
  imports: [LikeComponent, RouterLink, DecimalPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  readonly placeholderImage = '/images/image_placeholder.png';
  onImageError(event : Event) : void {
    const image = event.target as HTMLImageElement;

    if (image.getAttribute('src') !== this.placeholderImage){
      image.src = this.placeholderImage;
    }
  }
   @Input({ required: true }) product!: ProductCard;
}

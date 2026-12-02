import { Component, Input, OnChanges } from '@angular/core';
import type { SimpleChanges } from '@angular/core';
import type { ProductImage } from '../../models';

@Component({
  selector: 'app-images',
  imports: [],
  templateUrl: './images.component.html',
  styleUrl: './images.component.css',
})
export class ImagesComponent {
  @Input({ required : true }) images : ProductImage[] = [];
  @Input() productTitle = '';

  readonly placeholderImage = '/images/image_placeholder.png';

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;

    if (image.getAttribute('src') !== this.placeholderImage) {
      image.src = this.placeholderImage;
    }
  }
  orderedImages : ProductImage[] = [];
  selectedImage : ProductImage | null = null;

  ngOnChanges(changes : SimpleChanges): void {
    if (changes['images']) {
      this.orderedImages = [...this.images].sort(
        (first,second) => 
          first.position - second.position || first.id - second.id,
      );

      this.selectedImage = this.orderedImages[0] ?? null;
    }
  }

  selectImage(image : ProductImage) : void {
    this.selectedImage = image;
  }
}
import { Component, Input, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductImage } from '../../models';
interface GalleryImages {
  main : string , 
  thumbnails : string[]
}
@Component({
  selector: 'app-images',
  imports: [],
  templateUrl: './images.component.html',
  styleUrl: './images.component.css',
})
export class ImagesComponent {
  @Input('productImages') productImages : GalleryImages = {
    main : "/images/product-images/main.png",
    thumbnails : ["/images/product-images/main.png",'/images/product-images/thumbnail-1.png','/images/product-images/thumbnail-2.png','/images/product-images/thumbnail-3.png']
  }
  @Input('selectedImage') selectedImage : string = this.productImages.main;
  selectImage(image : string): void {
    this.selectedImage = image;
  }
}
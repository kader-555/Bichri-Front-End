import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductImage } from '../../models';

@Component({
  selector: 'app-images',
  imports: [],
  templateUrl: './images.component.html',
  styleUrl: './images.component.css',
})
export class ImagesComponent implements OnInit{
  productImage? : ProductImage; 
  constructor(private productService : ProductService){}
  ngOnInit(): void {
    this.productService.getProduct
  }
}

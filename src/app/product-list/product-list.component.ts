import { Component, OnInit, signal } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../services/product.service';
import type { ProductCard } from '../models';

@Component({
  selector: 'product-list',
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  readonly products = signal<ProductCard[]>([]);

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (page) => {
        this.products.set(
          page.results.map((product) => ({
            id: product.id,
            title: product.title,
            price: Number(product.price),
            imgSrc: product.images[0]?.image ?? '',
            nbLikes: product.likes_count,
          })),
        );
      },
      error: (error) => {
        console.error('Failed to load products', error);
      },
    });
  }
}

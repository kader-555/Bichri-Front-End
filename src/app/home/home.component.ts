import { Component, signal } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { CategoryComponent } from '../category/category.component';
import { ProductListComponent } from '../product-list/product-list.component';
import { ClosingSectionComponent } from '../closing-section/closing-section.component';
import { PromoCarouselComponent } from '../promo-carousel/promo-carousel.component';
@Component({
  selector: 'app-home',
  imports: [HeroComponent,CategoryComponent,ProductListComponent,ClosingSectionComponent,PromoCarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  /** null while the banners load; false when there is no active paid banner (then the hero shows). */
  readonly hasPromotions = signal<boolean | null>(null);
}

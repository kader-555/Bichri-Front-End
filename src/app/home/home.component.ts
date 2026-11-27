import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { CategoryComponent } from '../category/category.component';
import { ProductListComponent } from '../product-list/product-list.component';
import { ClosingSectionComponent } from '../closing-section/closing-section.component';
@Component({
  selector: 'home',
  imports: [HeroComponent,CategoryComponent,ProductListComponent,ClosingSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}

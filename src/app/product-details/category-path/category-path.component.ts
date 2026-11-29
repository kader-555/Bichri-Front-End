import { Component } from '@angular/core';

interface CategoryPathExample {
  parent : string ; 
  current : string ; 
}
@Component({
  selector: 'category-path',
  imports: [],
  templateUrl: './category-path.component.html',
  styleUrl: './category-path.component.css',
})
export class CategoryPathComponent {
  categoryPath : CategoryPathExample = {
    parent : "الملابس",
    current : 'ملابس رجالية',
  }
}

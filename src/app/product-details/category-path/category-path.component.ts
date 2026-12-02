import { Component, Input } from '@angular/core';
import type { Category } from '../../models';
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
  @Input({ required : true }) category : Category | null = null ; 
  @Input() categories : Category[] = [];

  get path(): Category[] {
    const result : Category[] = [];
    const visited = new Set<number>();

    let current : Category | null = this.category; 

    while (current && !visited.has(current.id)){
      result.unshift(current);
      visited.add(current.id);

      const parentId : number | null = current.parent_id;

      current = 
          parentId === null 
              ? null 
              : this.categories.find(
                  (category) => category.id === parentId,
              ) ?? null;
    }
    return result;
  }
}

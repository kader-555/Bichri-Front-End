import { Component, Input } from '@angular/core';
@Component({
  selector: 'rating',
  imports: [],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.css',
})
export class RatingComponent {
  @Input('rating') rating : number = 3;
  @Input('reviewCount') reviewCount: number = 3500;

  @Input('stars') stars : number[] = [1,2,3,4,5];
}

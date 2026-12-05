import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-rating',
  imports: [],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.css',
})
export class RatingComponent {
  @Input('rating') rating : number = 0;
  @Input('reviewCount') reviewCount: number = 0;

  readonly stars : number[] = [1,2,3,4,5];

  starIcon(star : number): string {
    const roundedRating = Math.round(this.rating *2 ) / 2;
    if (roundedRating >= star){
      return 'bi-star-fill';
    }

    if (roundedRating >= star - 0.5){
      return 'bi-star-half';
    }

    return 'bi-star';
  }
}

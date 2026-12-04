import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RatingComponent } from '../../../rating/rating.component';
import { User } from '../../../models';
interface SellerProfileExample {
  name : string;
  rating : number; 
  reviewCount : number;
  avatar : string;
}
@Component({
  selector: 'user-profile',
  imports: [RatingComponent, RouterLink],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent {
  @Input({ required : true }) seller!: User;
  get sellerName(): string {
    const fullName = 
      `${this.seller.first_name} ${this.seller.last_name}`.trim();

    return fullName || this.seller.username;
  }

  get reviewCount(): number {
    return this.seller.ratings_received.length;
  }

  get averageRating() : number {
    const ratings = this.seller.ratings_received;
    if (ratings.length === 0){
      return 0;
    }

    const total = ratings.reduce(
      (sum,rating) => sum + rating.score,
      0,
    );
    
    return total / ratings.length;
  }
}

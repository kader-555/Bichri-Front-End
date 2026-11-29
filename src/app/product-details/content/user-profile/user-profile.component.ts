import { Component } from '@angular/core';
import { RatingComponent } from '../../../rating/rating.component';
interface SellerProfileExample {
  name : string;
  rating : number; 
  reviewCount : number;
  avatar : string;
}
@Component({
  selector: 'user-profile',
  imports: [RatingComponent],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent {
  seller : SellerProfileExample = {
    name : 'أحمد دداه',
    rating: 3.0,
    reviewCount : 2058,
    avatar : "/images/avatar.png"
  }
  
}

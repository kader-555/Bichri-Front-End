import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RatingComponent } from '../../../rating/rating.component';
import { formatApiDate } from '../../../shared/date';
import type { Rating, User } from '../../../models';
@Component({
  selector: 'app-user-profile',
  imports: [RatingComponent, RouterLink],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
})
export class UserProfileComponent {
  @Input({ required : true }) seller!: User;

  readonly defaultAvatar = '/images/avatar.png';

  onAvatarError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (image.getAttribute('src') !== this.defaultAvatar) image.src = this.defaultAvatar;
  }

  get memberSince(): string {
    return formatApiDate(this.seller.date_joined, 'month');
  }

  /** The newest rating that has a written comment. */
  get latestReview(): Rating | null {
    return (
      this.seller.ratings_received
        .filter((rating) => rating.comment?.trim())
        .sort((a, b) => b.created.localeCompare(a.created) || b.id - a.id)[0] ?? null
    );
  }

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

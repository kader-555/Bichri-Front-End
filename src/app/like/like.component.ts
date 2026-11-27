import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'like',
  imports: [NgClass],
  templateUrl: './like.component.html',
  styleUrl: './like.component.css',
})
export class LikeComponent {
  isLiked : boolean = false ; 
  @Input('nbLikes') nbLikes : number = 0;
  onLike() {
    this.isLiked = !this.isLiked
    this.nbLikes = this.isLiked ? this.nbLikes + 1 : this.nbLikes - 1;
    }
}

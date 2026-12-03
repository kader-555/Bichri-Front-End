import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';
import { AuthModalService } from '../services/auth-modal.service';

@Component({
  selector: 'like',
  templateUrl: './like.component.html',
  styleUrl: './like.component.css',
})
export class LikeComponent {
  private productService = inject(ProductService);
  private auth = inject(AuthService);
  private modal = inject(AuthModalService);

  productId = input.required<number>();
  nbLikes = input(0);
  isLiked = input(false);

  /** Start from the inputs, then change locally when clicked. */
  liked = linkedSignal(() => this.isLiked());
  count = linkedSignal(() => this.nbLikes());
  private busy = signal(false);

  onLike(): void {
    if (!this.auth.isLoggedIn()) {
      this.modal.open('login');
      return;
    }
    if (this.busy()) return; // ignore double clicks while the request runs

    const wasLiked = this.liked();

    // Optimistic update: change the heart now, correct it with the server's answer.
    this.liked.set(!wasLiked);
    this.count.update((c) => c + (wasLiked ? -1 : 1));
    this.busy.set(true);

    const request$ = wasLiked
      ? this.productService.unlikeProduct(this.productId())
      : this.productService.likeProduct(this.productId());

    request$.subscribe({
      next: (state) => {
        this.liked.set(state.is_liked);
        this.count.set(state.likes_count);
        this.busy.set(false);
      },
      error: () => {
        // Undo the optimistic change.
        this.liked.set(wasLiked);
        this.count.update((c) => c + (wasLiked ? 1 : -1));
        this.busy.set(false);
      },
    });
  }
}
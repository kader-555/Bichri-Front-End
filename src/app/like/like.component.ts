import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';
import { AuthModalService } from '../services/auth-modal.service';
import type { ProductCard } from '../models';

@Component({
  selector: 'app-like',
  templateUrl: './like.component.html',
  styleUrl: './like.component.css',
})
export class LikeComponent {
  private productService = inject(ProductService);
  private auth = inject(AuthService);
  private modal = inject(AuthModalService);

  product = input.required<ProductCard>();

  /** Sellers can't like their own products: the heart only shows the count. */
  isOwn = computed(() => this.auth.currentUser()?.id === this.product().sellerId);

  /** Start from the product, then change locally when clicked. */
  liked = linkedSignal({ source: this.product, computation: (p) => p.isLiked });
  count = linkedSignal({ source: this.product, computation: (p) => p.nbLikes });
  private busy = signal(false);

  onLike(): void {
    if (!this.auth.isLoggedIn()) {
      this.modal.open('login');
      return;
    }
    if (this.isOwn() || this.busy()) return; // own product, or a request is running

    const wasLiked = this.liked();

    // Optimistic update: change the heart now, correct it with the server's answer.
    this.liked.set(!wasLiked);
    this.count.update((c) => c + (wasLiked ? -1 : 1));
    this.busy.set(true);

    const request$ = wasLiked
      ? this.productService.unlikeProduct(this.product().id)
      : this.productService.likeProduct(this.product().id);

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
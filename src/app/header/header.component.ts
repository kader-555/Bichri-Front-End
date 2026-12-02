import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuthModalService } from '../services/auth-modal.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  protected auth = inject(AuthService);
  protected modal = inject(AuthModalService);

  displayName = computed(() => {
    const user = this.auth.currentUser();
    return user?.first_name || user?.username || '';
  });

  readonly defaultAvatar = '/images/avatar.png';

  avatarUrl = computed(() => this.auth.currentUser()?.image || this.defaultAvatar);

  onAvatarError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(this.defaultAvatar)) {
      img.src = this.defaultAvatar;
    }
  }

  logout() {
    this.auth.logout();
  }
}
import { Component, input } from '@angular/core';

/**
 * Illustration + title + message, for "nothing here" situations.
 * Buttons/links go between the tags and are shown under the message:
 *   <app-empty-state image="..." title="..." message="...">
 *     <a routerLink="/" class="btn btn-accent">...</a>
 *   </app-empty-state>
 */
@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.css',
})
export class EmptyStateComponent {
  readonly image = input.required<string>();
  readonly title = input.required<string>();
  readonly message = input('');
}

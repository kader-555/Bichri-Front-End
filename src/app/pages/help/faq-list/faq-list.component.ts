import { Component, input } from '@angular/core';
import type { FaqItem } from '../help-content';

/** Accessible question/answer list built on native <details>/<summary>. */
@Component({
  selector: 'app-faq-list',
  templateUrl: './faq-list.component.html',
  styleUrl: './faq-list.component.css',
})
export class FaqListComponent {
  readonly items = input.required<readonly FaqItem[]>();
}

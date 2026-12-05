import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';

/**
 * "مشترياتي". There is no order flow (and no orders API) yet, so the page only shows
 * an empty state. Replace it with the real list once orders exist on the backend.
 */
@Component({
  selector: 'app-my-purchases',
  imports: [RouterLink, EmptyStateComponent],
  templateUrl: './my-purchases.component.html',
  styleUrl: './my-purchases.component.css',
})
export class MyPurchasesComponent {}

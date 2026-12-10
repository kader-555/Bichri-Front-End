import { 
  Component, 
  EventEmitter, 
  Input, 
  Output, 
  signal 
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-buy',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.css',
})
export class BuyComponent {
  @Input({ required: true }) price!: string;
  @Input() isAvailable = true;

  // Seller view
  @Input() isOwner = false;
  @Input() productId: number | null = null;
  @Input() busy = false;
  @Input() error = '';

  @Output() toggleAvailability = new EventEmitter<void>();
  @Output() deleteProduct = new EventEmitter<void>();

  /** Shows the "delete?" confirmation instead of the delete link. */
  confirmingDelete = signal(false);
}
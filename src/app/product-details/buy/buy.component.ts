import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-buy',
  imports: [],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.css',
})
export class BuyComponent {
  @Input({ required : true }) price!: string;
  @Input() isAvailable = true;
} 

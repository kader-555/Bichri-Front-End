import { Component, Input } from '@angular/core';
interface BuyExample {
  price : number; 
  originalPrice : number;
  currency : string;
}
@Component({
  selector: 'app-buy',
  imports: [],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.css',
})
export class BuyComponent {
  @Input('offer') offer : BuyExample = {
    price : 600,
    originalPrice : 1200,
    currency : 'أوقية جديدة'
  }
}

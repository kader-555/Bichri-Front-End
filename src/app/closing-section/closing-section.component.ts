import { Component } from '@angular/core';

@Component({
  selector: 'closing-section',
  imports: [],
  templateUrl: './closing-section.component.html',
  styleUrl: './closing-section.component.css',
})
export class ClosingSectionComponent {
  benefits  = [
    "إنشاء الحساب مجاني",
    "انشر منتجك بالصور والسعر في دقائق",
    "حساب واحد للبيع والشراء",
    "ضمان الدفع "
  ]
}

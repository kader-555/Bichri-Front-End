import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-closing-section',
  imports: [RouterLink],
  templateUrl: './closing-section.component.html',
  styleUrl: './closing-section.component.css',
})
export class ClosingSectionComponent {
  benefits  = [
    "إنشاء الحساب مجاني",
    "انشر منتجك بالصور والسعر في دقائق",
    "حساب واحد للبيع والشراء",
    "تقييمات تساعدك على اختيار البائع"
  ]
}

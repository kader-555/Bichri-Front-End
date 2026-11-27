import { Component } from '@angular/core';

@Component({
  selector: 'category',
  imports: [],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent {
  categories = [
  'السيارات والمركبات',
  'العقارات',
  'الهواتف والأجهزة اللوحية',
  'الإلكترونيات والكمبيوتر',
  'الأجهزة المنزلية',
  'الأثاث والمنزل',
  'الملابس والأزياء',
  'الجمال والعناية',
  'المواشي والحيوانات',
  'المواد الغذائية',
  'الأدوات والمعدات',
  'الرياضة والترفيه',
  'الخدمات',
  'أخرى',
];
}

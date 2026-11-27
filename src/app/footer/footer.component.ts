import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  footerGroups = [
  {
    title: 'استكشف',
    links: [
      'تصفّح المنتجات',
      'كل الفئات',
      'انشر منتجك',
      'أحدث المنتجات',
    ],
  },
  {
    title: 'حسابي',
    links: [
      'تسجيل الدخول',
      'إنشاء حساب',
      'منتجاتي',
      'مشترياتي',
      'الطلبات الواردة',
    ],
  },
  {
    title: 'مساعدة ومعلومات',
    links: [
      'من نحن',
      'كيف تعمل المنصة',
      'الأسئلة الشائعة',
      'نصائح للبيع والشراء بأمان',
      'تواصل معنا',
    ],
  },
];
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqListComponent } from '../faq-list/faq-list.component';
import type { FaqItem } from '../help-content';

@Component({
  selector: 'app-help-how-it-works',
  imports: [RouterLink, FaqListComponent],
  templateUrl: './how-it-works.component.html',
  styleUrl: '../help-page.css',
})
export class HowItWorksComponent {
  readonly sellerSteps = [
    { title: 'أنشئ حسابك', text: 'سجّل حسابًا مجانيًا بالاسم وبيانات التواصل الأساسية.' },
    { title: 'انشر منتجك', text: 'أضف العنوان والوصف والسعر والفئة والمدينة، وارفع صورًا واضحة للمنتج.' },
    { title: 'تابع إعلاناتك', text: 'من صفحة «منتجاتي» يمكنك تعديل الإعلان أو تغيير حالة توفّره أو حذفه.' },
  ];

  readonly buyerSteps = [
    { title: 'ابحث وتصفّح', text: 'استخدم البحث أو تصفّح الفئات، وصفِّ النتائج حسب السعر والمدينة والتوفّر.' },
    { title: 'اطّلع على التفاصيل', text: 'شاهد صور المنتج ووصفه وسعره، وزر صفحة البائع لتطّلع على تقييماته.' },
    { title: 'اتّخذ قرارك', text: 'عندما تجد ما يناسبك، تابع مع المنتج من صفحته واحرص على اتباع نصائح الأمان.' },
  ];

  readonly questions: FaqItem[] = [
    {
      question: 'هل أحتاج إلى حساب لتصفّح المنتجات؟',
      answer: 'لا، يمكن لأي زائر تصفّح المنتجات والبحث فيها. تحتاج إلى حساب فقط لنشر الإعلانات وإدارتها وتقييم البائعين.',
    },
    {
      question: 'كم صورة يمكنني إضافتها للإعلان؟',
      answer: 'يمكنك إضافة عدة صور وترتيبها، وتظهر الصورة الأولى كصورة غلاف في قائمة المنتجات.',
    },
    {
      question: 'كيف أعدّل إعلانًا نشرته؟',
      answer: 'افتح صفحة «منتجاتي»، ثم اختر الإعلان واضغط على تعديل. يمكنك تغيير النص والسعر والصور وحالة التوفّر.',
    },
  ];
}

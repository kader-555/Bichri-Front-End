import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqListComponent } from '../faq-list/faq-list.component';
import type { FaqItem } from '../help-content';

interface FaqGroup {
  id: string;
  title: string;
  icon: string;
  items: FaqItem[];
}

@Component({
  selector: 'app-help-faq',
  imports: [RouterLink, FaqListComponent],
  templateUrl: './faq.component.html',
  styleUrl: '../help-page.css',
})
export class FaqComponent {
  readonly groups: FaqGroup[] = [
    {
      id: 'faq-account',
      title: 'الحساب',
      icon: 'bi-person-circle',
      items: [
        {
          question: 'كيف أنشئ حسابًا؟',
          answer: 'اضغط على «إنشاء حساب» في أعلى الصفحة أو في التذييل، ثم املأ البيانات المطلوبة. يمكنك بعدها تسجيل الدخول مباشرة.',
        },
        {
          question: 'كيف أعدّل بيانات حسابي؟',
          answer: 'من قائمة الحساب افتح «الملف الشخصي»، وعدّل الاسم أو بيانات التواصل ثم احفظ التغييرات.',
        },
        {
          question: 'نسيت كلمة المرور، ماذا أفعل؟',
          answer: 'تواصل معنا من صفحة «تواصل معنا» وسنساعدك على استعادة الوصول إلى حسابك.',
        },
      ],
    },
    {
      id: 'faq-selling',
      title: 'البيع',
      icon: 'bi-tag',
      items: [
        {
          question: 'هل نشر الإعلان مجاني؟',
          answer: 'نعم، نشر الإعلانات على بيشري مجاني.',
        },
        {
          question: 'كيف أكتب إعلانًا جذّابًا؟',
          answer: 'استخدم عنوانًا واضحًا، وصورًا حقيقية بإضاءة جيدة، ووصفًا صادقًا لحالة المنتج، وسعرًا مناسبًا للسوق.',
        },
        {
          question: 'بعت المنتج، ماذا أفعل بالإعلان؟',
          answer: 'من صفحة «منتجاتي» غيّر حالة الإعلان إلى غير متوفر، أو احذفه إن لم تعد بحاجة إليه.',
        },
      ],
    },
    {
      id: 'faq-buying',
      title: 'الشراء',
      icon: 'bi-bag-check',
      items: [
        {
          question: 'كيف أجد منتجًا معيّنًا؟',
          answer: 'استخدم شريط البحث في الأعلى، ثم صفِّ النتائج حسب الفئة والسعر والمدينة، ورتّبها كما يناسبك.',
        },
        {
          question: 'كيف أعرف أن البائع موثوق؟',
          answer: 'زر صفحة البائع لتطّلع على تقييماته وتاريخ انضمامه وباقي إعلاناته، واقرأ نصائح الأمان قبل أي تعامل.',
        },
        {
          question: 'هل يمكنني تقييم البائع؟',
          answer: 'نعم، بعد تسجيل الدخول يمكنك تقييم البائع من صفحته لمساعدة باقي المستخدمين.',
        },
      ],
    },
  ];
}

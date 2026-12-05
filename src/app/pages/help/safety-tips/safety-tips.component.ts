import { Component } from '@angular/core';
import { FaqListComponent } from '../faq-list/faq-list.component';
import type { FaqItem } from '../help-content';

interface Tip {
  icon: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-help-safety-tips',
  imports: [FaqListComponent],
  templateUrl: './safety-tips.component.html',
  styleUrl: '../help-page.css',
})
export class SafetyTipsComponent {
  readonly buyerTips: Tip[] = [
    { icon: 'bi-person-check', title: 'تحقّق من البائع', text: 'اطّلع على تقييمات البائع وتاريخ انضمامه وإعلاناته الأخرى قبل أي خطوة.' },
    { icon: 'bi-eye', title: 'افحص المنتج', text: 'عاين المنتج وتأكّد من حالته ومطابقته للصور والوصف قبل الدفع.' },
    { icon: 'bi-cash-stack', title: 'لا تدفع مسبقًا', text: 'تجنّب تحويل أي مبلغ قبل استلام المنتج أو التأكد منه.' },
    { icon: 'bi-exclamation-triangle', title: 'احذر العروض المبالغ فيها', text: 'السعر المنخفض جدًا مقارنة بالسوق قد يكون علامة على الاحتيال.' },
  ];

  readonly sellerTips: Tip[] = [
    { icon: 'bi-camera', title: 'صور حقيقية', text: 'استخدم صورًا التقطتها بنفسك للمنتج، فهي تبني ثقة المشتري.' },
    { icon: 'bi-lock', title: 'احمِ بياناتك', text: 'لا تشارك كلمة المرور أو رموز التحقق أو بياناتك البنكية مع أي أحد.' },
    { icon: 'bi-geo', title: 'مكان آمن للقاء', text: 'إن احتجت لمقابلة المشتري، اختر مكانًا عامًا ومزدحمًا وفي وقت مناسب.' },
    { icon: 'bi-receipt', title: 'تأكّد من الدفع', text: 'لا تسلّم المنتج قبل التأكد من استلام المبلغ كاملًا.' },
  ];

  readonly questions: FaqItem[] = [
    {
      question: 'شككت في إعلان أو مستخدم، ماذا أفعل؟',
      answer: 'توقّف عن التعامل فورًا، ولا تشارك أي معلومات شخصية أو مالية، وأبلغنا من صفحة «تواصل معنا» مع رابط الإعلان.',
    },
    {
      question: 'هل يطلب فريق بيشري كلمة المرور؟',
      answer: 'لا. فريق بيشري لن يطلب منك أبدًا كلمة المرور أو رموز التحقق. أي رسالة تطلب ذلك محاولة احتيال.',
    },
  ];
}

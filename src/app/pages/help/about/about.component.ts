import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqListComponent } from '../faq-list/faq-list.component';
import type { FaqItem } from '../help-content';

@Component({
  selector: 'app-help-about',
  imports: [RouterLink, FaqListComponent],
  templateUrl: './about.component.html',
  styleUrl: '../help-page.css',
})
export class AboutComponent {
  readonly values = [
    { icon: 'bi-lightning-charge', title: 'البساطة', text: 'نشر الإعلان أو العثور على منتج يجب أن يكون سريعًا وواضحًا، دون خطوات معقّدة.' },
    { icon: 'bi-shield-check', title: 'الثقة', text: 'تقييمات البائعين وصفحاتهم العامة تساعدك على معرفة من تتعامل معه قبل أي خطوة.' },
    { icon: 'bi-geo-alt', title: 'القرب', text: 'تصفية المنتجات حسب المدينة تقرّبك من البائعين والمشترين في منطقتك.' },
    { icon: 'bi-people', title: 'المجتمع', text: 'بيشري مساحة يلتقي فيها الناس لبيع ما لا يحتاجونه وإيجاد ما يبحثون عنه.' },
  ];

  readonly questions: FaqItem[] = [
    {
      question: 'ما هي بيشري؟',
      answer: 'بيشري منصة إعلانات تجمع البائعين والمشترين في مكان واحد. يمكنك نشر منتجاتك بالصور والسعر والتفاصيل، أو تصفّح منتجات الآخرين والبحث فيها حسب الفئة والسعر والمدينة.',
    },
    {
      question: 'لمن صُمّمت المنصة؟',
      answer: 'للأفراد الذين يريدون بيع أغراضهم أو شراء منتجات بسهولة، وللبائعين الصغار الذين يبحثون عن مكان منظّم لعرض منتجاتهم.',
    },
    {
      question: 'هل استخدام بيشري مجاني؟',
      answer: 'نعم، إنشاء الحساب وتصفّح المنتجات ونشر الإعلانات مجاني.',
    },
  ];
}

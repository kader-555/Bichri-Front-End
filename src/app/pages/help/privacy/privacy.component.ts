import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEGAL_LAST_UPDATED } from '../help-content';

interface LegalSection {
  title: string;
  text: string;
  points?: string[];
}

// Draft text: to be reviewed (ideally by a legal professional) before it is relied on.
@Component({
  selector: 'app-help-privacy',
  imports: [RouterLink],
  templateUrl: './privacy.component.html',
  styleUrls: ['../help-page.css', '../legal-shared.css'],
})
export class PrivacyComponent {
  readonly lastUpdated = LEGAL_LAST_UPDATED;

  readonly sections: LegalSection[] = [
    {
      title: 'البيانات التي نجمعها',
      text: 'نجمع البيانات التي تقدّمها بنفسك عند إنشاء الحساب واستخدام المنصة:',
      points: [
        'بيانات الحساب: الاسم واسم المستخدم والبريد الإلكتروني ورقم الهاتف ورقم واتساب والصورة الشخصية.',
        'الإعلانات: العنوان والوصف والسعر والفئة والمدينة والصور.',
        'النشاط: الإعجابات والتقييمات التي تضيفها.',
      ],
    },
    {
      title: 'كيف نستخدم بياناتك',
      text: 'نستخدم بياناتك لتشغيل المنصة: إنشاء حسابك وتسجيل دخولك، وعرض إعلاناتك وصفحتك العامة، وحساب التقييمات، وتحسين الخدمة.',
    },
    {
      title: 'ما يظهر للآخرين',
      text: 'تظهر للزوار صفحتك العامة كبائع: الاسم والصورة وتاريخ الانضمام والإعلانات والتقييمات. لا نعرض كلمة المرور ولا نشاركها أبدًا.',
    },
    {
      title: 'التخزين في المتصفح',
      text: 'نحفظ رمز تسجيل الدخول في متصفحك (localStorage) لتبقى متصلًا، ويُحذف عند تسجيل الخروج.',
    },
    {
      title: 'مشاركة البيانات',
      text: 'لا نبيع بياناتك الشخصية. قد نشاركها فقط إذا طلبتها جهة مختصة وفق القانون.',
    },
    {
      title: 'حقوقك',
      text: 'يمكنك تعديل بياناتك من صفحة الملف الشخصي في أي وقت. لطلب حذف حسابك أو بياناتك، تواصل معنا.',
    },
    {
      title: 'تعديل السياسة',
      text: 'قد نحدّث هذه السياسة من وقت لآخر، ويظهر تاريخ آخر تحديث أعلى الصفحة.',
    },
  ];
}

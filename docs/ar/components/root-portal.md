# RootPortal (بوابة)

حاوية احتواء محتوى الطبقة المنبثقة: تُخرج الطبقة المنبثقة من شجرة عُقد الصفحة لتُعرض،
وحل مشكلة اقتطاع المستوى الثابت داخل شجرة مكوّنات البرنامج المصغّر بواسطة `overflow` /
`z-index` للأصل.

> تستخدم مكوّنات الطبقات المنبثقة select / cascader / date-picker / time-picker / popover /
> popconfirm / drawer هذا المكوّن داخليًا، ولا يحتاج الأمر عادةً إلى إدخاله مباشرة؛
> يلزم ذلك فقط عند إنشاء طبقة منبثقة مخصّصة.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">طبقة منبثقة خارج شجرة الصفحة</div>
      <div style="font-size: 12px; color: #909399;">الحاوية تنفذ النقر عبرها، ويستعيد المحتوى التفاعل</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">محتوى الطبقة المنبثقة</view>
</lh-root-portal>
```

الحاوية ثابتة `position: fixed` بملء الشاشة + `pointer-events: none` (يخترق النقر إلى
الصفحة)، ويجب أن يستعيد محتوى الطبقة المنبثقة `pointer-events: auto` على عُقدته الخاصة
ليكون قابلاً للتفاعل.

## آلية الاحتواء

- المكتبة الأساسية **≥ 2.25.2**: تسلك `<root-portal>` الأصلي في WeChat، ويخرج المحتوى
  فعليًا من شجرة عُقد الصفحة.
- الإصدارات الأدنى من المكتبة الأساسية: تُخفَّض إلى view ثابت داخل الصفحة (دون الخروج من
  شجرة الصفحة، ويُضمن المستوى عبر z-index).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| z-index | المستوى؛ عند عدم تمريره أو كونه ≤ 0 يُخصَّص تزايديًا بدءًا من 2000 عبر وحدة overlay | number | `0` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الطبقة المنبثقة (يتولى موضعه بنفسه ويضبط `pointer-events: auto`) |

## التخفيض على المنصة

- المكتبة الأساسية < 2.25.2 بدون `<root-portal>` أصلي: لا يخرج المحتوى من شجرة الصفحة،
  وإذا كان أحد الأسلاف يحتوي `overflow: hidden` / `transform` فقد يُقتطع المحتوى المنبثق.
- لا أحداث ولا مصدر أنماط (لا توجد أنماط root-portal في share، ويُحقن wxss عبر
  COMPONENT_WXSS_PATCHES في build-styles، راجع استثناء القاعدة الحمراء 2 في AGENTS.md).

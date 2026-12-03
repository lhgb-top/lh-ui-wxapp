# حاوي التخطيط Layout

حاوية هيكل الصفحة: `lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">الشريط العلوي</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">المنطقة الرئيسية</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">الشريط السفلي</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي (أعلى - وسط - أسفل)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>الشريط العلوي</lh-header>
  <lh-main>المنطقة الرئيسية</lh-main>
  <lh-footer>الشريط السفلي</lh-footer>
</lh-layout>
```

## هيكل الشريط الجانبي

```xml
<lh-layout>
  <lh-aside width="80">الشريط الجانبي</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>الشريط العلوي</lh-header>
    <lh-main>المنطقة الرئيسية</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| direction | اتجاه الترتيب (horizontal / vertical؛ عند وجود Aside استخدم horizontal + تداخل) | string | `horizontal` |

## Aside Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| width | عرض الشريط الجانبي (number يُعامَل كـ px) | number / string | `300` |
| extra-class | اسم صنف مخصّص (سيناريوهات الكتابة فوق مستوى الصفحة؛ يكفي عادةً استخدام `addGlobalClass`) | string | — |

## Header / Main / Footer Props

المكوّنات الثلاثة هي حاويات بحتة وتشترك في الـ props نفسها؛ قواعد الأنماط موجودة في
مخرجات تنقية lh-layout، وتُعاد استخدامها عبر `styleIsolation: 'shared'`.

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| extra-class | اسم صنف مخصّص (سيناريوهات الكتابة فوق مستوى الصفحة؛ يكفي عادةً استخدام `addGlobalClass`) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الحاوية (المكوّنات الخمسة كلها حاويات فتحات بحتة) |

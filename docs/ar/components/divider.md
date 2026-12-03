# فاصل Divider

خط فاصل يفصل بين المحتوى، يدعم الأشكال الأفقية / الرأسية والشكل الحامل لنص.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">الفصل الأول</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">الفصل الثاني</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## مع نص

> اختلاف المنصة: يستخدم طرفا vue3 / uniapp الفتحة الافتراضية لحمل النص؛
> والتطبيق الصغير لا يستطيع كشف ما إذا كانت الفتحة تحوي محتوى، فالشكل
> المكافئ على المنصة هو prop اسمه `text`، ويُعرَض محتوى الفتحة ملتصقًا بعد
> النص.

```xml
<lh-divider text="الفصل الأول"></lh-divider>
<lh-divider text="نص على اليسار" label-position="left"></lh-divider>
<lh-divider text="خط منقّط" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| direction | الاتجاه (horizontal / vertical) | string | `horizontal` |
| dashed | خط متقطع | boolean | `false` |
| text | النص (الشكل المكافئ على المنصة، راجع شرح الاختلاف أعلاه) | string | — |
| label-position | محاذاة النص (left / center / right) | string | `center` |
| border-style | نمط الحد (dashed / dotted)، أولوية على dashed | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى يُلحق بعد نص text (التطبيق الصغير لا يستطيع كشف محتوى الفتحة، فاستخدم prop text للنص الرئيسي) |

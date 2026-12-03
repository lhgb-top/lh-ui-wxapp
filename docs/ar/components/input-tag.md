# إدخال الوسوم InputTag

إدخال مجموعة نصوص على هيئة وسوم: الإضافة / الحذف كله يسلك الدوال النقية لـ
share core (`insertInputTag` / `removeInputTag` / `getInputTagClassNames`
هي المصادر الحقيقية).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">حبر</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">ألوان</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="بعد الإدخال اضغط مفتاح الإتمام">
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="بعد الإدخال اضغط مفتاح الإتمام"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['حبر'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## مفتاح الإطلاق

`trigger` يحدد طريقة الإرسال: `enter` (افتراضي، مفتاح الإتمام في لوحة
المفاتيح الناعمة)، `comma` (يُرسَل بمجرد إدخال فاصلة لاتينية)، `space`
(يُرسَل بمجرد إدخال مسافة):

```xml
<lh-input-tag trigger="comma" placeholder="أدخل ثم اكتب فاصلة لاتينية"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="أدخل ثم اكتب مسافة"></lh-input-tag>
```

## الحد الأقصى / التكرار / القراءة فقط / التعطيل

```xml
<lh-input-tag max="{{3}}" placeholder="الحد الأقصى 3 وسوم"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['عنصر للقراءة فقط']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['عنصر معطّل']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | قائمة الوسوم الحالية | string[] | `[]` |
| trigger | مفتاح إرسال الإطلاق `enter` / `comma` / `space` | string | `enter` |
| placeholder | عنصر نائب | string | `''` |
| max | الحد الأقصى للوسوم (غير الموجب يعني بلا حد) | number | `0` |
| allow-duplicate | السماح بتكرار الوسوم | boolean | `false` |
| readonly | قراءة فقط (لا يُعرض حقل الإدخال ولا زر الإغلاق) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر الوسوم | `{ value }` |
| change | تغيّر الوسوم | `{ value }` |
| add | إرسال وسْم واحد | `{ tag }` |
| remove | حذف وسْم واحد | `{ tag }` |

## تراجعات المنصة

- التنقّل بلوحة المفاتيح / حذف الوسم الأخير عبر backspace غير مضمَّن: إنّ
  `<input>` في التطبيق الصغير لا يملك أحداث مفاتيح، فيسلك enter مسار
  `bindconfirm` (مفتاح الإتمام في لوحة المفاتيح الناعمة)، ويسلك comma /
  space حكم الحرف الأخير من قيمة الإدخال؛ ويتم الحذف عبر نقرة `__tag-close`
- لا تُربَط انتقالات الحركة؛ ولا تُضمَّن خصائص aria (قناة خصائص إمكانية
  الوصول في التطبيق الصغير)

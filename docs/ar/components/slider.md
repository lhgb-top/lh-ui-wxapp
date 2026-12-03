# شريط تمرير Slider

شريط التمرير: سحب باللمس + النقر على المسار يستقر في أقرب نقطة، وتُحسب النسبة
المئوية والتعبيئة عبر دوال share core النقية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المرتبطة | number | `null` |
| min | الحد الأدنى | number | `0` |
| max | الحد الأقصى | number | `100` |
| step | حجم الخطوة | number | `1` |
| disabled | تعطيل | boolean | `false` |
| range | وضع النطاق (غير مدعوم على المنصة) | boolean | `false` |
| show-input | إظهار حقل الإدخال (غير مدعوم على المنصة) | boolean | `false` |
| size | الحجم | string | `''` |
| marks | علامات التدرج | object | `null` |

## التخفيض على المنصة

- لا تُعاد كتابة `model-value` أثناء السحب، ويُرسَل عند الإفلات (تتولى نسخة محلية حمل السحب)
- يُحمَّى قياس المسار قبل أول تفاعل (تخزين مؤقت غير متزامن لـ SelectorQuery)
- `range` / `show-input` / `marks` غير مدعومة على المنصة (لا يوجد في MP ربط موثوق
  بالمقبضين وحقل الإدخال)

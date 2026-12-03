# تقييم Rate

تقييم بالنجوم: النقر لاختيار نجمة كاملة، ويتم النص وإعادة العرض عبر دوال share core النقية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 نقاط</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المرتبطة (عدد النجوم) | number | `0` |
| max | الحد الأقصى للنجوم | number | `5` |
| allow-half | نصف نجمة (خُفِّضت على المنصة إلى اختيار نجمة كاملة، انظر أدناه) | boolean | `false` |
| readonly | للقراءة فقط | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| character | حرف مخصّص | string | `★` |
| show-score | إظهار نص الدرجة | boolean | `false` |
| score-template | قالب الدرجة (عنصر `{score}` النائب) | string | `{score}` |

## التخفيض على المنصة

- `allow-half` النصف نجمة يُخفَّض على المنصة إلى نجمة كاملة: ليس لأحداث اللمس في MP نقطة سقوط موثوقة بدقة نصف بكسل، فيقع الاختيار دائمًا على نجمة كاملة (نفس التخفيض المطبَّق في فرع MP لدى uniapp)

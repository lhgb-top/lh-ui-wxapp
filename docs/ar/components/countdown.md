# العد التنازلي Countdown

عدّ تنازلي لحظي: مدفوع بفرق ساعة الجدار (لا ينحرف عند التبديل إلى الخلفية)،
ويدعم وضعين: العرض المباشر المتحكَّم به والعدّ الذاتي غير المتحكَّم به، مع
رموز التنسيق `DD / HH / mm / ss / S`. يستهلك المنطق النقي من
`@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## العرض المباشر المتحكَّم به

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // رد الاتصال عند بلوغ الصفر
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | المللي ثانية المتبقية (العرض المباشر المتحكَّم به: المكوّن لا يقود نفسه) | `number` | — |
| time | المدة الإجمالية غير المتحكَّم بها ms (عدّ ذاتي بعد التركيب عبر auto-start) | `number` | — |
| format | سلسلة التنسيق (الرموز `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | البدء تلقائيًا بعد التركيب في الوضع غير المتحكَّم به | `boolean` | `true` |
| millisecond | تحديث لكل إطار (يُوصى بتشغيله عند عرض رقم المللي ثانية) | `boolean` | `false` |
| disabled | تعطيل (يُرمَّد ويُوقَف العد) | `boolean` | `false` |
| aria-label | اسم الإتاحة (عند عدم التمرير يُؤخذ نص التنسيق) | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر المللي ثانية المتبقية (رد نداء لكل خطوة في الوضع غير المتحكَّم به) | `{ value }` |
| finish | بلوغ العد التنازلي الصفر | — |

## إمكانية الوصول

- العنصر الجذر `aria-role="timer"`، والاسم القابل للوصول يُؤخذ من `aria-label` أو نص التنسيق

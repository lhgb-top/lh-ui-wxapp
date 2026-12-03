# تثبيت Affix

تثبيت عناصر الصفحة داخل النطاق المرئي.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">تثبيت في الأعلى</span>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي (التمرير على مستوى الصفحة)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>تثبيت في الأعلى</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

يُحقِن `scrollTop` من قبل المستخدم (تمرير الصفحة عبر `onPageScroll`، وscroll-view
عبر `detail.scrollTop` الخاص بـ `bindscroll`). يتم قياس العنصر النائب عبر
createSelectorQuery: عند الثبات يُقاس العنصر النائب، وعند عدمه يُقاس العنصر نفسه
(لتجنّب حلقة التغذية الراجعة المسدودة).

## التثبيت في الأسفل

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

عندما يكون `offset-bottom > 0` يُطبَّق حكم التثبيت السفلي (أولويةً على offset-top).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| offset-top | الإزاحة عن الأعلى | number | `0` |
| offset-bottom | الإزاحة عن الأسفل (>0 يعني تثبيتًا سفليًا) | number | `0` |
| target | علامة حاوية التمرير (غير فعّال على الجهاز، موجود لمحاذاة API فقط) | string | — |
| scroll-top | حقن ارتفاع التمرير (يقود الحكم) | number | `0` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر حالة التثبيت | `{ fixed }` |

::: tip تراجعات الجهاز
مسار تحسين IntersectionObserver غير مدعوم في MP، فيُعتمد القياس المُحرَّك
بالتمرير بشكل موحّد؛ و`target` (محدِّد حاوية التمرير في H5) غير فعّال على الجهاز.
:::

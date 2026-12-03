# عرض دوار Carousel

عرض دوار أفقي: تغليف `swiper` الأصلي (دون كتابة الإيماءات يدويًا)، (يُخطَّط autoplay / interval / circular + توحيد ردود أحداث change، ونقاط مرسومة يدويًا
(bottom ضمن تدفّق المستند / overlay متراكبة). وتستهلك رياضيات ترقيم الصفحات
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    الصفحة الأولى للمناظر
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

> **اختلاف المنصة (مُسجَّل)**: لا يدعم WXML الأصلي في WeChat المنافذ النطاقية،
> لذا يكتب المستخدم محتوى الصفحات مباشرةً ضمن المنفذ الافتراضي على هيئة
> `swiper-item` أصلي (صيغة التمرير)، ويُمرَّر عدد الصفحات عبر `count` لتغذية
> النقاط المرسومة يدويًا — وبذلك يختلف عن «المنفذ الافتراضي متعدد الأبناء
> يحسب الصفحات تلقائيًا» في جانب الويب ثلاثي الأطراف، وعن «العناصر مدفوعة
> بالبيانات» في uniapp؛ و`show-arrow` صيغة جانب الويب للمكتبي ولا يُعرض
> على هذه المنصة.

## الاستخدام الأساسي

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">الصفحة الأولى</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثانية</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثالثة</view></swiper-item>
</lh-carousel>
```

## العرض التلقائي وعدم التكرار

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">الصفحة الأولى</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثانية</view></swiper-item>
  <swiper-item><view class="page">الصفحة الثالثة</view></swiper-item>
</lh-carousel>
```

## مُتحكَّم فيه (model-value)

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | رقم الصفحة الحالية (مُتحكَّم فيه؛ عند عدم تمريره يسير غيرَ مُتحكَّمٍ به) | `number` | — |
| count | عدد الصفحات (لتغذية النقاط المرسومة يدويًا؛ ويُكتب محتوى الصفحات مباشرةً swiper-item داخل المنفذ الافتراضي) | `number` | `0` |
| autoplay | فاصل العرض التلقائي ms (0 / عدم التمرير = لا عرضًا تلقائيًا) | `number` | `0` |
| loop | التكرار الدائري (يُخطَّط إلى circular الخاص بـ swiper) | `boolean` | `true` |
| indicator | هيئة المؤشر | `"dots" \| "none"` | `'dots'` |
| indicator-position | موضع المؤشر | `"bottom" \| "overlay"` | `'bottom'` |
| height | الارتفاع px | `number` | `200` |
| show-arrow | سهما اليمين واليسار لجانب الويب المكتبي (لا يُعرضان على هذه المنصة، ويُحتفظ بالموضع للعقد فقط) | `boolean` | `false` |
| disabled | معطّل (يُرمَّز باللون الرمكي ويُوقف العرض التلقائي) | `boolean` | `false` |
| aria-label | اسم إمكانية الوصول (عند عدم تمريره يُؤخذ من تبليغ رقم الصفحة) | `string` | — |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| change | تبديل الصفحة (توحيد autoplay / الإصبع / البرمجة عبر current) | `{ value }` |
| input | إعادة كتابة رقم الصفحة المُتحكَّم فيه (يُطلَق مع change عند تمرير model-value) | `{ value }` |

## Slots

| الاسم | الوصف |
| --- | --- |
| default (الافتراضي) | محتوى صفحات العرض الدوار: كتابة `swiper-item` أصلي مباشرةً، كل عنصر صفحة |

## إمكانية الوصول

- العنصر الجذري `aria-role="region"` + `aria-roledescription="carousel"`،
  ويُؤخذ اسم إمكانية الوصول من `aria-label` أو نص تبليغ رقم الصفحة؛ ولكل
  نقطة من النقاط `aria-label="n / total"`

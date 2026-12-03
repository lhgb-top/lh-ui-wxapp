# معاينة الصورة ImagePreview

معاينة الصور: عرض ملء الشاشة لقائمة صور مع دعم التكبير والتمرير الأصليين.
المحفِّز ملفوف بمنفذ default، والنقر يفتحه؛ ويمكن أيضًا التحكم فيه عبر
`selectComponent` باستدعاء `open(index)` / `close()` حتميًا.

> **اختلاف المنصة (مُسجَّل)**: هذا المنص **مُختزَل إلى غلاف رفيع للـ API
> الأصلي `wx.previewImage`** — فشكل تطبيقات web الثلاثة ذاتية الرسم
> (portal + لفتات + swiper مرسوم ذاتيًا) غير مُسلَّم على هذا المنص، وتحصل
> المعاينة الأصلية مجانًا على التكبير / التمرير / إمكانيات النقر المزدوج.
> المكوّن نفسه **لا يعرض طبقة قناع / swiper / طبقة لفتات**، والعرض الجذري هو
> غلاف المحفِّز فقط (منفذ default). حسابات الفهرس (الالتفاف loop / حجز
> الحدود) وحالات الفتح والإغلاق ونصوص الفهرس و labels إمكانية الوصول تستهلك
> جميعها الدوال النقية لـ share core/image-preview؛ و`swipe-duration` /
> `close-on-press-overlay` / `show-close` / `min-zoom` / `max-zoom` هي
> **مواضع لمواءمة واجهة API**، إذ لا يملك `wx.previewImage` القدرة المقابلة،
> **ولا تسري على هذا المنص**. `close()` لا يملك API أصليًا للإغلاق: يُضبَط
> `model-value = -1` ويُطلَق حدث `close`.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر / معاينة wx.previewImage الفعلية على الجهاز (الرسم أعلاه توضيح بنيوي فقط)</p>

## الاستخدام الأساسي

`images` قائمة عناوين الصور، و`model-value` الفهرس الحالي (`-1` = مغلق،
مُتحكَّم به). يلفّ منفذ default المحفِّز، والنقر يفتح بدءًا من الفهرس الحالي:

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## استدعاء method

عبر `selectComponent` استدعِ `open(index)` / `close()`:

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">افتح الصورة الثانية</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index الافتراضي 0
}
```

يُطبَّع فهرس `open(index)` عبر share `resolveImagePreviewIndex`: عند
`loop=true` (افتراضي) تُلَفّ القيم المتجاوزة / السالبة وفق العدد الكلي، وإلا
تُحجَز عند الصورة الأولى / الأخيرة.

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | يُطلَق بعد نجاح `open()` في الفتح (المعاينة الأصلية لا تستدعي، وإعادة الكتابة التحكمية يتابعها جانب الاستخدام) | `{ index: number }` |
| close | يُطلَقه `close()` (`wx.previewImage` لا يملك استدعاء إغلاق أصلي) | `{}` |
| update:model-value | يُطلَق عندما يُعيد `open()` / `close()` كتابة modelValue (مواءمةً مع منظور dialog / drawer) | `{ value: number }` |

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| images | قائمة عناوين الصور (عند المصفوفة الفارغة يحرس `open()` دون فتح) | `string[]` | `[]` |
| model-value | الفهرس الحالي (مُتحكَّم به؛ `-1` = مغلق) | `number \| null` | `-1` |
| loop | تقليب الصفحات دائريًا (يطبَّق على تطبيع فهرس `open(index)`) | `boolean` | `true` |
| show-index | عرض مؤشر الفهرس (هذا المنص لا يعرض مؤشرًا مرسومًا ذاتيًا، بل ينتج حقل عرض `indexText` فقط) | `boolean` | `true` |
| swipe-duration | مدة انتقال التمرير ms (**موضع مواءمة واجهة API، غير سارٍ**) | `number \| null` | `300` |
| close-on-press-overlay | الإغلاق عند النقر على القناع (**موضع مواءمة واجهة API، غير سارٍ**) | `boolean` | `true` |
| show-close | عرض زر الإغلاق (**موضع مواءمة واجهة API، غير سارٍ**) | `boolean` | `true` |
| min-zoom | الحد الأدنى للتكبير بإصبعين (**موضع مواءمة واجهة API، المعاينة الأصلية تدير التكبير بنفسها، غير سارٍ**) | `number \| null` | `1` |
| max-zoom | الحد الأقصى للتكبير بإصبعين (**موضع مواءمة واجهة API، المعاينة الأصلية تدير التكبير بنفسها، غير سارٍ**) | `number \| null` | `3` |

## Methods

| الطريقة | الوصف | المعاملات |
| --- | --- | --- |
| open | يفتح المعاينة الأصلية (index الافتراضي 0، مُطبَّع وفق loop؛ القائمة الفارغة تُنذر ولا تفتح) | `(index?: number)` |
| close | الإغلاق (لا يوجد API إغلاق أصلي: يُضبَط modelValue = -1 ويُطلَق حدث close) | — |

## إمكانية الوصول

العرض الجذري `aria-role="button"` + `aria-label` (عند عدم تمرير label مخصّص
يُحتاط بـ «معاينة الصورة، الصورة i / N`)؛ وتنتج حالة الفتح عبر share
`getImagePreviewClassNames` المعدِّل `lh-image-preview--visible` (قالب هذا
المنص لا يعرض القناع، ويصلح اسم الصنف كحقل عرض لحالة الفتح والإغلاق
ليتعرّف عليه جانب الاستخدام).

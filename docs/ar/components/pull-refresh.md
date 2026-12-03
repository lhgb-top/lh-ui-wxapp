# تحديث بالسحب PullRefresh

تحديث بالسحب: آلة حالة الإيماءة pulling → loosing → loading → success،
وتحويل الإزاحة وآلة الحالة كلها تستهلك المنطق النقي في
`@lh-ui/share/lib/core/pull-refresh/logic`. حامل التمرير على هذا الطرف هو
scroll-view يُصدِّره المكوّن نفسه (سلسلة prop الخاصة بـ `refresher-enabled`،
دون كتابة الإيماءات يدوياً).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">العنصر 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">العنصر 2</div>
    <div style="padding: 10px 0;">العنصر 3</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

> **اختلاف المنصة (مُسجَّل)**: يستخدم uniapp/wxapp تعيين أحداث refresher
> الخاص بـ scroll-view؛ وطرف alipay لا يملك refresher فيتدهور إلى
> `onPullDownRefresh` على مستوى الصفحة (يُسجَّل استخدام مستوى الصفحة)؛
> وأطراف web الثلاثة تستخدم إيماءات اللمس.

## الاستخدام الأساسي

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">العنصر {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## رأس مخصّص

الفتحة المُسماة `head` تستبدل تنبيه النص الافتراضي:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>اسحب للتحديث</text></view>
  <view>المحتوى</view>
</lh-pull-refresh>
```

## التعطيل

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | تحديث جارٍ (متحكَّم به) | `boolean` | `false` |
| head-height | ارتفاع الرأس / عتبة التشغيل px (تُ map إلى refresher-threshold) | `number` | `50` |
| pulling-text | تنبيه السحب (عند عدم تمريره يُؤخَذ من حزمة اللغة pullRefresh.pulling) | `string` | `''` |
| loosing-text | تنبيه الإفلات (عند عدم تمريره يُؤخَذ من حزمة اللغة pullRefresh.loosing) | `string` | `''` |
| loading-text | تنبيه أثناء التحديث (عند عدم تمريره يُؤخَذ من حزمة اللغة pullRefresh.loading) | `string` | `''` |
| success-text | تنبيه النجاح (عند عدم تمريره يُؤخَذ من حزمة اللغة pullRefresh.success) | `string` | `''` |
| disabled | تعطيل السحب (refresher-enabled=false) | `boolean` | `false` |
| aria-label | اسم إمكانية الوصول | `string` | `''` |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| input | تغيّر حالة التحديث (عند التشغيل يُكتب رجوعًا true؛ مسار v-model) | `{ value }` |
| refresh | بلوغ القمة لبدء التحديث (يضبط المستخدم model-value=false بعد سحب البيانات) | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الصفحة |
| head | رأس مخصّص |

## إمكانية الوصول

تعكس العقدة الجذر `aria-busy` حالة التحديث؛ و`aria-label` فارغ عند عدم
تمريره.

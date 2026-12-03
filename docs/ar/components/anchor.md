# مرساة Anchor

الانتقال إلى موضع محدد داخل الصفحة.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">القسم الأول</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">القسم الثاني</div></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">محتوى القسم الأول</view>
<view id="section-2">محتوى القسم الثاني</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'القسم الأول' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

عند النقر على المرساة: إذا مُرِّر `target` يُطلَق حدث `update:scrollIntoView`
ليربطه المستخدم بـ `scroll-into-view` الخاص بـ scroll-view؛ وعند عدم تمريره
تحتاط `wx.pageScrollTo({ selector })`. تقع عُقد المرساة داخل صفحة المستخدم،
ويتم القياس عبر SelectorQuery على مستوى الصفحة.

## التداخل

يدعم `items` تداخل `children` (المستويات تُزاح تلقائيًا):

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| items | قائمة المرسيات (`id` / `title` / `children`) | array | `[]` |
| target | علامة scroll-view المرجعي (تمريره يفعّل عقد الأحداث) | string | — |
| scroll-top | حقن ارتفاع التمرير | number | `0` |
| offset | الإزاحة العلوية | number | `0` |
| direction | اتجاه الترتيب | string | `vertical` |
| smooth | تمرير سلس (للاحتياطي على مستوى الصفحة) | boolean | `true` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر المرساة النشطة | `{ id }` |
| click | النقر على رابط المرساة | `{ id }` |
| update:scrollIntoView | عقد تحديد موقع التمرير (يُربط بـ scroll-into-view) | `{ id }` |

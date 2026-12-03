# ترقيم الصفحات Pagination

عندما يكون حجم البيانات كبيراً جداً، استخدم ترقيم الصفحات لتقسيم البيانات.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## الوظائف الكاملة

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

يُحمَّل تبديل عدد العناصر عبر `picker` مدمج (وضع selector)؛ وإدخال القفز
بين الصفحات عبارة عن «تحرير مسوّدة + إرسال لمرة واحدة عند confirm/blur».

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| total | العدد الإجمالي للعناصر | number | `0` |
| page-size | عدد العناصر في كل صفحة | number | `10` |
| current | الصفحة الحالية (متحكَّم بها، يُعاد عبر `bind:update:current`) | number | `1` |
| page-sizes | أعداد العناصر الاختيارية لكل صفحة | number[] | `[10, 20, 30, 40]` |
| show-total | عرض العدد الإجمالي للعناصر | boolean | `false` |
| show-size-changer | عرض تبديل عدد العناصر | boolean | `false` |
| show-jumper | عرض إدخال القفز بين الصفحات | boolean | `false` |
| simple | الوضع المبسّط | boolean | `false` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:current | تغيّر الصفحة الحالية | `{ value }` |
| change | تغيّر الصفحة الحالية | `{ current, pageSize }` |
| update:page-size | تغيّر عدد العناصر في كل صفحة | `{ value }` |
| size-change | تغيّر عدد العناصر في كل صفحة | `{ pageSize }` |

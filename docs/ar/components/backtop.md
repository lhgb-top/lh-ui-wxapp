# العودة للأعلى BackTop

العودة إلى أعلى الصفحة بنقرة واحدة.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

عند النقر للعودة إلى الأعلى: إذا مُرِّر `target` يُطلَق `update:scrollTop(0)`
ليربطه المستخدم بـ `scroll-top` الخاص بـ scroll-view؛ وعند عدم تمريره تحتاط
`wx.pageScrollTo`. انتقالات الإظهار والإخفاء تمر عبر أصناف المراحل + setTimeout
(لا يوجد transitionend موثوق).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| target | علامة scroll-view المرجعي (تمريره يفعّل عقد الأحداث) | string | — |
| scroll-top | حقن ارتفاع التمرير (يقود الإظهار والإخفاء) | number | `0` |
| visibility-height | عتبة الإظهار | number | `200` |
| right | المسافة عن الحافة الجانبية px | number | `40` |
| bottom | المسافة عن الحافة السفلية px | number | `40` |
| smooth | تمرير سلس | boolean | `true` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| click | النقر للعودة إلى أعلى الصفحة | — |
| scrollend | يُطلَق بعد توقف التمرير بـ 150ms مع مراعاة الارتداد | `{ scrollTop }` |
| update:scrollTop | عقد تمرير العودة إلى الأعلى (يُربط بـ scroll-top) | `{ value }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى مخصّص (الافتراضي أيقونة سهم علوي من iconfont) |

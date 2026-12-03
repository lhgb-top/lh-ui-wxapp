# شريط التنقل العلوي Navbar

شريط تنقّل علوي على مستوى التطبيق: عنوان في الوسط + إجراءات على الجانبين
(النص والأيقونة يمكن عرضهما معاً). عند تثبيت `fixed` في الأعلى يُحجز
مكان تلقائياً لمنع الانهيار (ارتفاع الحجز 44px، وهو نفس قيمة رمز styles).
يُطلِق الحدثان `left-click` / `right-click` من `catchtap` الداخلي،
ويتولّى المستخدم في معامل الاستدعاء إجراءات التنقّل مثل `wx.navigateBack`.

> **اختلاف المنصة (مُسجَّل)**: التثبيت fixed وهندسة الحجز مُنفَّذان على هذا
> الطرف (الصنف المعدِّل `--fixed` من أنماط share + عرض الحجز
> `.lh-navbar__placeholder`)؛ ويتبع placeholder القيمة الافتراضية لـ fixed
> (التطبيع عبر `resolveNavbarProps` في share).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>رجوع</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">مكتبة مكوّنات lh-ui</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>الإعدادات</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

`title` هو العنوان في الوسط، ومتى كان أي من `left-text` / `left-icon`
أو `right-text` / `right-icon` غير فارغ يُعرض منطق الإجراءات المقابل:

```xml
<lh-navbar title="مكتبة مكوّنات lh-ui" left-text="رجوع" left-icon="arrow-left" />
```

## أحداث الإجراءات الأيسر / الأيمن

يُطلِق منطق الإجراءات عبر `catchtap` الحدثين `left-click` / `right-click`
(detail فارغ):

```xml
<lh-navbar
  title="التفاصيل"
  left-text="رجوع"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## التثبيت في الأعلى وحجز المكان

يُثبِّت `fixed` الشريط في الأعلى (z-index 1000، وهو أدنى من floating-panel
ومكدّس الطبقات المنبثقة)، ويتبع `placeholder` القيمة الافتراضية لـ `fixed`
(حجز المكان لمنع الانهيار)؛ أما `placeholder="{{false}}` الصريح فلا يحجز
المكان (تُدار التخطيط بنفسك):

```xml
<lh-navbar title="تثبيت علوي" fixed="{{true}}" />
<!-- يكافئ -->
<lh-navbar title="تثبيت علوي" fixed="{{true}}" placeholder="{{true}}" />
```

## خط الفصل السفلي

`bordered` افتراضياً `true` (خط فصل سفلي)؛ و`bordered="{{false}}" يُلغيه:

```xml
<lh-navbar title="بدون خط فصل" bordered="{{false}}" />
```

## فتحة العنوان المخصّصة

عند عدم تمرير `title` تحمل الفتحة الافتراضية محتوى منطقة العنوان:

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>عنوان مخصّص</text>
  </view>
</lh-navbar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان الأوسط | string | `''` |
| left-text | نص الزر الأيسر (يمكن عرضه مع left-icon) | string | `''` |
| left-icon | اسم الأيقونة اليسرى (اسم رمز iconfont) | string | `''` |
| right-text | نص الزر الأيمن (يمكن عرضه مع right-icon) | string | `''` |
| right-icon | اسم الأيقونة اليمنى (اسم رمز iconfont) | string | `''` |
| bordered | خط الفصل السفلي | boolean | `true` |
| fixed | تثبيت في الأعلى | boolean | `false` |
| placeholder | حجز المكان عند تثبيت fixed (افتراضياً يتبع fixed) | boolean | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | منطقة العنوان (يسري عند عدم تمرير title) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| left-click | النقر على الإجراء الأيسر (العرض ببوابة showLeft) | — |
| right-click | النقر على الإجراء الأيمن (العرض ببوابة showRight) | — |

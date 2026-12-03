# أيقونة Icon

التطبيق الصغير لا يدعم `<svg>`، لذا تسلك الأيقونات **خط iconfont** (مضمَّن
base64، مكتفٍ ذاتيًا دون الاعتماد على ملفات خطوط).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> قبل الاستخدام يجب إدخال iconfont في `app.wxss` (إنّ `@import` في WXSS لا
> يحلّ أسماء حزم npm، فيجب الإشارة نسبيًا إلى `miniprogram_npm`، راجع
> [دليل التثبيت](/ar/guide/installation)):
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## الحجم

`size` عندما يكون رقمًا يُعرض وفق px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## اللون

اللون يسلك نمطًا مضمّنًا `style` (إنّ WXSS لا يملك دلالات توارث currentColor،
فلا يمكن إمرار اللون عبر class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| name | اسم الأيقونة (قائمة `LH_ICON_SVGS_CONST` الخاصة بـ share) | string | — |
| size | الحجم (رقم بوحدة px) | number / string | يرث حجم الخط |
| color | اللون (قيمة CSS color) | string | يرث اللون |

## توضيح

مصدر الأيقونات في `@lh-ui/share` داخل `src/core/icon/svgs.ts`، ويُترجَم في
هذا المستودع عبر `build:iconfont` إلى ttf بترميز base64؛ لإضافة أيقونة
جديدة عدّل share ثم أعد تشغيل البناء.

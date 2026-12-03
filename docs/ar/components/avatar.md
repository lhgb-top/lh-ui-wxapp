# Avatar (صورة رمزية)

الصورة الرمزية: ثلاث هيئات صورة وأيقونة ونص، مع تراجع تلقائي درجةً بدرجة عند
فشل التحميل.

> اختلافات الجهاز: الصور تمر عبر `<image mode>`، ولا يوجد نمط مكافئ تام لـ
> `scale-down` في `fit`، فيُعتمد الأقرب دلالةً وهو aspectFit (الانحراف مُسجَّل).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">ح</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">بر</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="رسم الحبر"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="رسم الحبر"></lh-avatar>
</lh-space>
```

## الحجم والشكل

```xml
<lh-avatar text="ص" size="small"></lh-avatar>
<lh-avatar text="ك" size="large"></lh-avatar>
<lh-avatar text="م" shape="square"></lh-avatar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| src | عنوان الصورة؛ عند فراغه يُتراجَع تباعًا إلى الأيقونة ثم النص | string | — |
| alt | نص بديل عند فشل تحميل الصورة، ويعمل في الوقت نفسه اسمًا للوصول | string | — |
| icon | اسم الأيقونة (تُعرض عندما يكون src فارغًا أو يفشل تحميله) | string | — |
| text | محتوى الصورة الرمزية النصية (يُعرض الحرف الأول) | string | — |
| shape | الشكل (circle / square) | string | `circle` |
| size | الحجم (mini / small / medium / large / x-large؛ السلسلة الفارغة تحتمي بالتكوين العام) | string | التكوين العام أو `medium` |
| fit | نمط قصّ الصورة (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:error | فشل تحميل الصورة ( يكون المكوّن قد تراجع تلقائيًا إلى الأيقونة / النص) | — |

# شبكة Grid

شبكة CSS ذات 24 عمودًا: حاوية `lh-row` + أعمدة `lh-col`.

> اختلاف المنصة: نقاط التوقّف الاستجابية (xs~xl) غير متاحة — التطبيق الصغير
> لا يملك matchMedia (وطرف uniapp MP يثبّت أيضًا تخفيض xs)؛ و`gutter` لتباعد
> الأعمدة مؤجَّل (في طرف uniapp يُمرَّر عبر provide/inject، والتطبيق الصغير
> لا يملك هذه الآلية).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## إزاحة الأعمدة والمحاذاة

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| justify | الترتيب على المحور الرئيسي (start / center / end / space-between / space-around) | string | `start` |
| align | المحاذاة على المحور المتعامد (top / middle / bottom) | string | `top` |
| wrap | التفاف الأسطر | boolean | `true` |

## Col Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| span | عدد الأعمدة المشغولة (نظام 24 عمودًا، 0 = لا يشغل أعمدة ولموضعة فقط) | number | `24` |
| offset | عدد أعمدة الإزاحة من جانب البداية | number | `0` |
| push | عدد أعمدة الإزاحة للأمام | number | `0` |
| pull | عدد أعمدة الإزاحة للخلف | number | `0` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | في row محتوى حاوية الشبكة، وفي col محتوى العمود (كلا المكوّنين ذو منفذ افتراضي) |

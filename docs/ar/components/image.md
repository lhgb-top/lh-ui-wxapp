# صورة Image

حاوية الصور: نمط القصّ والتحميل الكسول واحتياطي الفشل والمعاينة الأصلية.

> اختلاف المنصة: المعاينة تسلك الـ API الأصلي `wx.previewImage` (إنّ عارض
> التكبير ذاتي الرسم في طرف plus يعتمد على teleport + document، وهو غير
> متاح في التطبيق الصغير ولا يُسلَّم)؛ والقصّ يسلك `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">احتياطي alt</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="منظر طبيعي"
  fit="cover"
></lh-image>
```

```css
/* demo-img: يحدد جانب الاستخدام أبعاد المكوّن */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## المعاينة بالنقر والتحميل الكسول

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="منظر طبيعي"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="منظر طبيعي" lazy></lh-image>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| src | عنوان الصورة | string | — |
| alt | النص البديل (اسم إمكانية الوصول + نص احتياطي فشل التحميل) | string | — |
| fit | نمط القصّ (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | إمكانية المعاينة بالنقر (wx.previewImage) | boolean | `false` |
| preview-src-list | قائمة صور المعاينة (عند عدم التمرير تُختزَل إلى [src]) | string[] | `[]` |
| lazy | تحميل كسول (`lazy-load` الأصلي للمكوّن `<image>`) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:error | فشل تحميل الصورة (يكون المكوّن قد انتقل إلى احتياطي alt) | — |
| bind:click | النقر على الصورة | — |

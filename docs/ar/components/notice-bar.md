# شريط الإشعارات NoticeBar

إعلان بنمط السيرة المتحركة: عندما يتجاوز المحتوى سعة الحاوية يتمرّر أفقياً
(يدخل من طرف ويخرج من الطرف الآخر، بحلقة لا فاصلة فيها)، وكذلك يُدعَم
الوضع الساكن والتكديس متعدد الأسطر. يُخفي زر الإغلاق `closeable` الشريط
داخلياً بعد إطلاق `close`؛ ويمكن إعادة التشغيل عبر أسلوب `replay`
(يُطلِق `replay` ويعيد القياس ثم البدء).

> **اختلاف المنصة (مُسجَّل)**: التمرير في طرف MP **مدفوع بـ setData** —
> يستخدم طرف web CSS animation / rAF، أمّا هذا الطرف فيدفع كل 30ms
> مقدار `speed` × 30 / 1000 px، وتُحسَب الهندسة بالكامل (هل يحتاج تمرير،
> مدة الدورة الواحدة، عدد نسخ النص المتكرَّر) عبر الدوال النقية في share
> core/notice-bar. **النصوص متعددة الأسطر (مفصولة بـ `\n`) تُرصّ ساكنة**،
> ولا يُدفَع التمرير إلا في سيناريو السطر الواحد (لا معنى لتمرير أسطر متعددة
> على الشاشات الضيقة، وهو نهج مُسجَّل على هذا الطرف).

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">إشعار النظام: تضيف عائلة lh-ui خمسة أعضاء جدد إلى مكوّناتها، جرّبها.</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (التمرير سلوك زمن التشغيل)</p>

## الاستخدام الأساسي

`text` هو نص الإعلان، و`mode` افتراضياً `roll` (يتمرّر عند تجاوز المحتوى
السعة، بسرعة 60px/s وتأخير أول تشغيل 1000ms):

```xml
<lh-notice-bar text="إشعار النظام: تضيف عائلة lh-ui خمسة أعضاء جدد إلى مكوّناتها، جرّبها." />
```

## الأيقونة اليسرى وزر الإغلاق

`left-icon` اسم أيقونة الإعلان (اسم رمز iconfont)؛ و`closeable` يعرض زر
إغلاق على الجانب الأيمن، ويُخفي المكوّن نفسه داخلياً بعد النقر وإطلاق `close`:

```xml
<lh-notice-bar
  text="إشعار قابل للإغلاق"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## الوضع الساكن

عند `mode="none"` يُعرض المحتوى ساكنًا (وعند عدم التجاوز يكون وضع roll
ساكناً كذلك):

```xml
<lh-notice-bar text="إشعار ساكن" mode="none" />
```

## السرعة وتأخير أول تشغيل

`speed` هي سرعة التمرير (px/s)، و`delay` تأخير أول تشغيل (ms):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## إعادة التشغيل

الحصول على نسخة المكوّن عبر `selectComponent` ثم استدعاء أسلوب `replay`
(يُطلِق حدث `replay` ويعيد القياس ثم بدء التمرير):

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('إعادة التشغيل')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## نص متعدد الأسطر

النصوص المفصولة بـ `\n` تُرصّ ساكنة سطراً سطراً (نهج مُسجَّل على هذا
الطرف، بدون تمرير):

```xml
<lh-notice-bar text="{{'السطر الأول من الإشعار\nالسطر الثاني من الإشعار'}}" mode="none" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| text | نص الإعلان (عند تعدد الأسطر بـ `\n` يُعرض كل سطر على حدة) | string | `''` |
| mode | وضع الإعلان (`roll` سيرة متحركة / `none` ساكن) | string | `'roll'` |
| speed | سرعة التمرير px/s | number | `60` |
| delay | تأخير أول تشغيل ms | number | `1000` |
| closeable | زر الإغلاق الأيمن | boolean | `false` |
| left-icon | اسم أيقونة الإعلان اليسرى (اسم رمز iconfont) | string | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| close | النقر على زر الإغلاق (إخفاء داخلي) | — |
| replay | إعادة التشغيل (يُطلَق بواسطة أسلوب المثيل `replay`) | — |

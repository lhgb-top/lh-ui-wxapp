# Popover (مربع منبثق)

عند النقر على عنصر أو تعليق المؤشر عليه يظهر مربّع منبثق يحمل محتوى
أغنى نسبياً.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">العنوان</div>
      <div class="lh-popover__content">هذا محتوى مربّع منبثق.</div>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-popover title="العنوان" placement="top">
  <lh-button size="small">انقر للإظهار</lh-button>
  <view slot="content">هذا محتوى مربّع منبثق.</view>
</lh-popover>
```

المُطلِق في الفتحة الافتراضية؛ ومحتوى المربع المنبثق يُوضع في الفتحة
المُسماة `content`. تسير الطبقة المنبثقة عبر root-portal + القياس بإطارين
غير متزامنين (قلب الاتجاه + سهم يشير إلى مركز المُطلِق).

## الجهة / العرض / السهم

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| placement | جهة الانبثاق (الاتجاهات الـ 12 في share) | string | `top` |
| trigger | طريقة التشغيل (hover / focus يتدهوران على هذا الطرف إلى نقرة) | string | `click` |
| width | عرض الطبقة المنبثقة | string / number | — |
| title | العنوان | string | — |
| visible | هل يُعرض (متحكَّم به) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| arrow | عرض السهم | boolean | `true` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُطلِق |
| content | محتوى المربع المنبثق |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:visible | تغيّر الإظهار/الإخفاء | `{ value }` |
| show / hide | إظهار / إخفاء | — |

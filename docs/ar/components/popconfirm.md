# Popconfirm (تأكيد منبثق)

عند النقر على عنصر يظهر مربّع تأكيد منبثق، يحمل عمليات التأكيد الفورية
متوسطة المخاطر.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">هل تريد حذف هذا السجل؟</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-popconfirm
  title="هل تريد حذف هذا السجل؟"
  confirm-text="حذف"
  cancel-text="أعد التفكير"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">حذف</lh-button>
</lh-popconfirm>
```

تسير الطبقة المنبثقة عبر root-portal + القياس بإطارين غير متزامنين (قلب
الاتجاه عبر computePosition في share)، ويتولّى القناع الشفاف داخل الصفحة
الإغلاق عند النقر خارجه (**إغلاق القناع لا يُطلِق cancel**).

## النوع الدلالي

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | محتوى التأكيد | string | — |
| type | النوع الدلالي (`info` / `warning` / `danger`) | string | `warning` |
| placement | جهة الانبثاق (الاتجاهات الـ 12 في share) | string | `top` |
| trigger | طريقة التشغيل (hover / focus يتدهوران على هذا الطرف إلى نقرة) | string | `click` |
| visible | هل يُعرض (متحكَّم به) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| show-icon | عرض الأيقونة الدلالية | boolean | `true` |
| confirm-text | نص زر التأكيد | string | `确定` |
| cancel-text | نص زر الإلغاء | string | `取消` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُطلِق |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:visible | تغيّر الإظهار/الإخفاء | `{ value }` |
| confirm | النقر على التأكيد | — |
| cancel | النقر على الإلغاء (إغلاق القناع لا يُطلِقه) | — |
| show / hide | إظهار / إخفاء | — |

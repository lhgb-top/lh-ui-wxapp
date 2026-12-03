# Notification إشعار

تنبيهات إعلامية شاملة تطفو في زوايا الصفحة الأربع.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">تم الحفظ بنجاح</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

ضع مكوّن نقطة تركيب واحد في الصفحة لاستخدام الخدمة الأمريّة:

```xml
<!-- في wxml الصفحة، وضع واحد يكفي -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'إشعار النظام',
  content: 'هذه رسالة إشعار',
  type: 'info',
})
// إغلاق مبكر
handle.close()
```

## الطرق المختصرة الدلالية

```ts
openLhNotification.success('تم الحفظ بنجاح')
openLhNotification.info('عنوان معلومات')
openLhNotification.warning('مساحة التخزين على وشك النفاد')
openLhNotification.danger('فشلت المزامنة')
// يتطلب error تمرير type مباشرةً (بنفس منهج uniapp)
openLhNotification({ title: 'خطأ', type: 'error' })
```

## الموقع والديمومة

```ts
openLhNotification({ title: 'أسفل اليسار', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

مواضع الزوايا الأربع: `top-right` (افتراضي) / `top-left` / `bottom-right` / `bottom-left`؛
`duration: 0` لا يُغلق تلقائيًا ولا يُغلق إلا يدويًا.

## الإعداد العام

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (مطلوب) | string | — |
| content | المحتوى | string | — |
| type | النوع الدلالي | string | `info` |
| duration | مدة الإغلاق التلقائي (0 = أبدًا) | number | الإعداد العام (الافتراضي `4500`) |
| position | الموقع | string | `top-right` |
| show-close | إظهار زر الإغلاق | boolean | `true` |
| onClick | رد النقر (نقر البطاقة يطلق الرد فقط دون الإغلاق) | function | — |
| onClose | رد الإغلاق | function | — |

::: tip آلية المنصة
متوافق مع خدمتَي message / loading الأمريّتين في هذا المستودع: store على مستوى الوحدة +
اشتراك-نشر بطبقة listener-set. ومؤقت الإغلاق التلقائي على نسخة host ويُنظَّف عند
الانفصال (لمنع بقاء setData والردود بعد مغادرة الصفحة). وعند عدم تركيب host
تُطلق استدعاءات الخدمة تحذيرًا في وقت التطوير.
:::

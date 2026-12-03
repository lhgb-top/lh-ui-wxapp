# ConfigProvider (إعداد)

التطبيق الصغير لا يوفّر provide/inject، فيمرّ الإعداد العام عبر
**نمط Singleton لوحدة JS + إطلاق الأحداث** (نفس أصل شكل LhLocale في share
كبثّ أحداث نقي).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">تغليف mode="dark": يبدّل الصنف .dark رموز الوضع الداكن عبر التسلسل</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">زر رئيسي</button>
    <button class="lh-button lh-button--default lh-button--medium">زر افتراضي</button>
  </div>
  <div class="lh-tag lh-tag--primary">وسم في الوضع الداكن</div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (مبدّل السمة أعلى الصفحة للمقارنة مع الوضع الفاتح)</p>

## إعداد JS (موصى به)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // قيمة احتياطية للحجم العام
      zIndex: 2000,        // مرجع مستوى الطبقات المنبثقة
      locale: 'zh-CN',     // اللغة
      theme: 'cerblue',    // اسم سمة الإعداد المسبق
    })
  },
})
```

القراءة أو الاشتراك في التغييرات من أي مكان:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('تغيّر الإعداد', next)
})
```

## تغليف العرض (الوضع الداكن)

تعمل رموز الوضع الداكن عبر تسلسل الصنف `.dark`. تكفي إضافة مكوّن تغليف لتبديل
الوضع الفاتح / الداكن لكل الشجرة الفرعية:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| الخاصية | الوصف |
| --- | --- |
| `setLhConfig(patch)` | دمج تحديث الإعداد وإبلاغ المستمعين |
| `getLhConfig()` | قراءة الإعداد الحالي (عرض للقراءة فقط) |
| `onLhConfigChange(fn)` | الاشتراك في التغييرات، وإرجاع دالة إلغاء الاشتراك |

## ConfigProvider Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| mode | وضع السمة (light / dark) | string | `light` |
| locale | اللغة (BCP-47، مثل `zh-CN` / `en-US`؛ عندما تكون غير فارغة تُكتب في singleton الإعداد وترتبط مع share lhlocale، فتتبدّل المكوّنات التي أُخذت نصوصها فورًا) | string | `''` |

شكلان متكافئان لحقن اللغة:

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

المكوّنات التي أُخذت نصوصها (table / date-picker / time-picker / transfer /
pagination) تُعيد التصيير تلقائيًا عند تغيّر اللغة؛ أما المكوّنات التي لم
تُؤخَذ نصوصها فتبقى على الاحتياطي الصيني.

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الصفحة المُراد تغليفه (في وضع العرض يتسلسل الوضع الداكن عبر الشجرة الفرعية) |

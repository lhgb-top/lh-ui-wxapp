# التثبيت

## المتطلبات الأساسية

- أدوات مطوّري WeChat (يُوصى بإصدار Stable)
- مكتبة Mini Program الأساسية ≥ 3.5.0

## التثبيت عبر npm

ثبّت في جذر مشروع Mini Program (الدليل الذي يحتوي على `project.config.json`):

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

ثم من قائمة أدوات مطوّري WeChat: **أدوات → Build npm** لإنشاء `miniprogram_npm/`.

## استيراد السمة والأيقونات

استورد الرموز (tokens) و iconfont في `app.wxss`. **انتبه لآلية المنصة**: لا يقوم `@import` في WXSS بحل أسماء حزم npm (تعيين اسم الحزمة → `miniprogram_npm` يطبّق فقط على js/json الخاص بـ `usingComponents`)، لذا يجب استخدام مسارات نسبية في wxss وبما أن `app.wxss` و `miniprogram_npm` كلاهما في miniprogramRoot، تُكتب بشكل موحّد `./miniprogram_npm/...`:

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> يعتمد وقت تشغيل `@lh-ui/share` الذي تعتمد عليه المكونات على نفس عملية Build npm بصيغة cjs، دون الحاجة لاستيراده يدويًا.

## استيراد المكوّنات عند الحاجة

أعلِن `usingComponents` في ملف `.json` الخاص بالصفحة أو المكوّن (استيراد عند الحاجة بطبيعته؛ الصفحات غير المستخدمة لا تزيد حجم الحزمة):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## الإعداد العام (اختياري)

عيّن الحجم / السمة / اللغة العامة في `app.ts` (متوافق مع ConfigProvider لكل منصة):

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```

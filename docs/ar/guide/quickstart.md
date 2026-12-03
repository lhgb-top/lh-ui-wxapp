# البدء السريع

## صفحة مصغّرة

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "الرئيسية",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">انقر</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## الخدمات الأمرية (message / loading)

لا تملك برامج Mini Program القدرة على تركيب العقد ديناميكيًا، لذا تستخدم الخدمات الأمرية **نمط مكوّن نقطة التركيب**: يكفي وضع مكوّنات الـ host في wxml الصفحة (عدم وضعها لا يسبب خطأً، بل يحرّك تحذير `console.warn` أثناء التطوير فقط):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('تم الحفظ')
  },
  onSubmit() {
    showLhLoading({ text: 'جاري الإرسال' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## محاذاة تسمية props / الأحداث

تتوافق أسماء props والأحداث لكل مكوّن واحدًا بواحد مع إصدارات vue3 / react / uniapp (المصصد الرسمي للعقد هو `src/core/<component>/types.ts` ضمن `@lh-ui/share`)، وانتقالك بين المنصات يتطلب تغيير صياغة القالب فقط. اصطلاحات التسمية:

- السمات دائمًا **kebab-case** (`label-position`، `show-word-limit`) بما يتوافق مع اصطلاحات قوالب Mini Program
- الأحداث دائمًا **bind:&lt;name&gt;** (`bind:click`، `bind:change`، `bind:close`)
- السمات المنطقية تتبع أسلوب Mini Program (`disabled`، `plain` — كتابتها تعني true)

# درج Drawer

طبقة منبثقة تنزلق من حافة الشاشة وتحمل إجراءات تفصيلية.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">قناع</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">اللوحة اليمنى</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-button bind:click="open">فتح الدرج</lh-button>
<lh-drawer model-value="{{visible}}" title="عنوان" bind:update:model-value="onClose">
  <view>محتوى الدرج</view>
  <view slot="footer">أزرار سفلية</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` متحكَّم به، وتُعاد التغييرات عبر `update:model-value`. ويحمل
انتقال الدخول والخروج آلة حالة من أصناف المراحل + setTimeout (300ms، موافق
لمُدّة share scss).

## الاتجاه والحجم

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

الاتجاه `right` / `left` / `top` / `bottom`؛ والحجم عرضًا للجانبين
وامتدادًا للأعلى والأسفل، وتُحوَّل الأرقام إلى px.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | ما إذا كان يُعرض (متحكَّم به) | boolean | `false` |
| title | العنوان | string | — |
| direction | الاتجاه | string | `right` |
| size | حجم اللوحة | string / number | `30%` |
| mask-closable | النقر على القناع يُغلق | boolean | `true` |
| show-close | إظهار زر الإغلاق | boolean | `true` |
| lock-scroll | قفل اختراق التمرير | boolean | `true` |
| close-on-esc | الإغلاق عبر ESC (لا يوجد ESC على المنصة، ويُهمَل التصريح) | boolean | `true` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | جسم الدرج |
| footer | التذييل |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر الإظهار / الإخفاء | `{ value }` |
| open | الفتح (model-value من false إلى true) | — |
| close | الإغلاق | `{ reason }` |

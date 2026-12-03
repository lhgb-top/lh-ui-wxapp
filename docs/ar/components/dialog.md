# مربع حوار Dialog

نافذة منبثقة على مستوى الصفحة بقناع. يُعترَض اختراق التمرير عبر
`catchtouchmove` (لا يوجد حل DOM في التطبيق الصغير).

> لا يوجد مفتاح ESC في التطبيق الصغير، فيُبقى التصريح بـ
> `close-on-press-escape` (مواءمة API) لكنه لا يسري على المنصة.

<div class="sim-frame">
  <!-- الصنف overlay بتموضع ثابت، ويُرتَّب داخل المحاكي إلى تموضع مطلق محلي -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">تنبيه</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">هل تريد حذف هذا السجل؟</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">إلغاء</button>
        <button class="lh-button lh-button--primary lh-button--small">تأكيد</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-button type="primary" bind:click="open">فتح</lh-button>

<lh-dialog visible="{{visible}}" title="تنبيه" bind:close="onClose">
  <view>منطقة المحتوى</view>
  <view slot="footer">
    <lh-button bind:click="onClose">إلغاء</lh-button>
    <lh-button type="primary" bind:click="onConfirm">تأكيد</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| visible | ما إذا كان سيُعرض | boolean | `false` |
| title | العنوان | string | — |
| width | العرض (تُضاف px للأرقام) | number / string | — |
| top | الإزاحة العلوية | string | — |
| lock-scroll | قفل التمرير (catchtouchmove على القناع) | boolean | `true` |
| close-on-click-modal | النقر على القناع يُغلق | boolean | `true` |
| close-on-press-escape | الإغلاق عبر ESC (يُهمَل على المنصة) | boolean | `true` |
| position | الموضع | string | `center` |
| z-index | المستوى (عند عدم التمرير لا يُصدر أي تصريح) | number | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | منطقة المحتوى |
| footer | منطقة الإجراءات (صف الأزرار) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:open | الفتح (يُطلَق عندما يتحول visible من false إلى true) | — |
| bind:close | الإغلاق | `{ reason }` (modalClick / close) |

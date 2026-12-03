# MenuItemGroup (مجموعة القائمة)

حاوية مجموعة القائمة (عرضية بحتة): عنوان المجموعة + قائمة عناصر القائمة
بداخلها، تُستخدم مع `lh-menu`؛ يمكن وضع العنوان عبر خاصية `title` أو
فتحة `title`.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">المواضيع</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">الرسم بالحبر</div>
    <div style="padding: 8px 16px;">دانتشينغ</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">التقنيات</div>
    <div style="padding: 8px 16px;">الرسم التفصيلي</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="المواضيع">
    <lh-menu-item index="ink">الرسم بالحبر</lh-menu-item>
    <lh-menu-item index="danqing">دانتشينغ</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">عنوان الفتحة</view>
    <lh-menu-item index="gongbi">الرسم التفصيلي</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | عنوان المجموعة (يمكن أيضاً استخدام فتحة title) | `string` | `''` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | عناصر القائمة داخل المجموعة (lh-menu-item / lh-sub-menu) |
| title | عنوان المجموعة (يتجاوز خاصية title) |

## إمكانية الوصول

- حاوية القائمة `aria-role="group"`؛ العنوان عقدة نصية عادية

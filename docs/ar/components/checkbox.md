# مربع اختيار Checkbox

شكل مرسوم ذاتيًا (مظهر المكوّن متطابق عبر الأطراف)، وتُرسم علامة التحديد عبر iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">تم تحديده</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">غير محدد</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">معطّل</span>
    </label>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي (تحكم فردي)

```xml
<lh-checkbox label="الموافقة على اتفاقية المستخدم" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## تحديد متعدد في قائمة (الحفاظ على المجموعة يدويًا)

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> سيوفّر P1 مكوّن `lh-checkbox-group` لاستضافة دلالات المجموعة (مواءمة مع مكوّنات form في الأطراف الأخرى).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | قيمة هذا العنصر (تُجمَّع في وضع المجموعة) | any | — |
| label | نص الوسم | string | — |
| disabled | تعطيل | boolean | `false` |
| checked | حالة التحديد المتحكَّم بها | boolean | `false` |
| indeterminate | حالة غير محدد (الصنف المُعدِّل `--indeterminate`، سيناريو خانة تحديد الكل؛ له أولوية على checked في الرسم) | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | احتياطي لنص الوسم (الأولوية لـ label prop، وعند كتابتهما معًا يُلحق بعد label) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:change | تبديل | `{ checked, value }` |

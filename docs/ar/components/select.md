# منتقي Select

اختيار منسدل: مُطلِق (نص / مسح / سهم) + طبقة منبثقة (محمولة عبر `lh-root-portal`، وقياس
التموضع بإطارين) + قناع شفاف داخل الصفحة (يُغلق عند النقر خارجه). تحتوي اللوحة على
`scroll-view` يحمل الخيارات، وعند تفعيل `filterable` تتضمن اللوحة حقل تصفية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">الخيار الأول</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">اختر</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'الخيار الأول', value: '1' },
      { label: 'الخيار الثاني', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المرتبطة | any | — |
| options | الخيارات (`{label, value, disabled?}`) | array | `[]` |
| size | الحجم | string | `''` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `false` |
| placeholder | العنصر النائب | string | `''` |
| filterable | قابل للتصفية | boolean | `false` |
| placement | جهة الانبثاق | string | `bottom` |

## التخفيض على المنصة

- تأثيرات الانتقال غير مربوطة (تتحمل حالتا الدخول والخروج مباشرة عبر visible)
- التنقّل بلوحة المفاتيح غير مدعوم (لا تدعم MP أحداث لوحة المفاتيح)

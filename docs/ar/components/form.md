# نموذج Form

مكوّن حاوية: يلتف حول `lh-form-item` ليوفّر سياق محاذاة الـ label / التحقق،
وتمرّ قواعد التحقق بالدوال النقية share `validateFormField`. يُمرَّن ربط حقول
النموذج عبر سجل relations، دون حاجة إلى provide/inject.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">الاسم</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">الاسم</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">العدد</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">ملاحظة</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">ملاحظة</span><input class="lh-input__inner" style="width: 100%;" placeholder="اختياري"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="الاسم" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="العدد">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">إرسال</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: 'أدخل الاسم', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: 'التحقق ناجح', icon: 'success' }))
      .catch(() => wx.showToast({ title: 'التحقق فاشل', icon: 'none' }))
  },
})
```

تُكشَف methods عبر `selectComponent`: `validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model | كائن بيانات النموذج (يتحقق مرتبطًا مع prop الخاص بـ form-item) | object | `{}` |
| rules | قواعد التحقق (المفاتيح هي أسماء prop) | object | `{}` |
| label-position | موضع الـ label `right` / `left` / `top` | string | `right` |
| label-width | عرض الـ label (تُحوَّل الأرقام إلى px) | string \| number | `''` |
| inline | نموذج سطري | boolean | `false` |

## تراجعات المنصة

- مواءمة المكانة مع uniapp: التحقق كله يسلك الدوال النقية لـ share core،
  وبدون أي نسخ في هذا المستودع
- لا تُصدَر أحداث: تحمل نتيجة التحقق عبر عرض `__error` الخاص بـ form-item

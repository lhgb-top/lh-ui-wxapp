# حقل إدخال Input

حقل إدخال ذو label عائم (التفاعل موافق لـ floating label في Material 3،
والسلوك موازى عبر الأطراف).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">اسم المستخدم</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="أدخل اسم المستخدم">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">ملاحظة</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="حالة تعطيل" disabled>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-input label="اسم المستخدم" placeholder="أدخل اسم المستخدم" value="{{value}}" bind:input="onInput"></lh-input>
```

استخدام مُتحكَّم به: أعد كتابة value في استدعاء `bind:input` (موافق لِدلالة
v-model في vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## موضع الـ label

```xml
<lh-input label="البريد الإلكتروني" label-position="top"></lh-input>
<lh-input label="رمز التحقق" label-position="left"></lh-input>
```

تُدعم القيم `float` (افتراضي، عائم) / `top` / `left` / `right` / `bottom`.

## عدّ الأحرف

```xml
<lh-input label="ملاحظة" maxlength="{{20}}" show-word-limit></lh-input>
```

## قابل للمسح / معطّل / كلمة المرور

```xml
<lh-input label="بحث" clearable></lh-input>
<lh-input label="كلمة المرور" password></lh-input>
<lh-input label="قراءة فقط" value="غير قابل للتعديل" disabled></lh-input>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | قيمة الإدخال (مُتحكَّم بها) | string | `''` |
| type | نوع input الأصلي (text/number/idcard/digit) | string | `text` |
| size | الحجم | string | إعداد عمومي أو `medium` |
| label | نص الـ label | string | — |
| label-position | موضع الـ label | string | `float` |
| placeholder | نص العنصر النائب | string | — |
| password | وضع كلمة المرور | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `false` |
| show-word-limit | عرض عدّاد الأحرف | boolean | `false` |
| maxlength | الطول الأقصى (-1 يعني بلا حد) | number | — |
| minlength | الطول الأدنى (لعرض العدّاد) | number | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:input | إدخال | `{ value }` |
| bind:change | تغيّر القيمة (نفس input) | `{ value }` |
| bind:focus | تركيز | — |
| bind:blur | فقد التركيز | — |
| bind:clear | النقر على زر المسح | — |

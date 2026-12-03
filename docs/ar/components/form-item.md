# FormItem (عنصر النموذج)

أصغر وحدة في النموذج: label (يتضمّن نجمة الإلزام) + منطقة المحتوى + نص
الخطأ. يُمرَّر السياق من الأب `lh-form` عبر relations (موضع label / نمط
label / model)، وتُدمَج `rules` الخاصة به مع rules على مستوى form ثم تسلك
share `validateFormField`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">الاسم<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">الاسم</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">البريد الإلكتروني<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">البريد الإلكتروني</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">صيغة البريد الإلكتروني غير صحيحة</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="الاسم" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| prop | اسم الحقل (يقابل مفتاح model / rules الخاص بـ form) | string | `''` |
| label | نص الـ label | string | `''` |
| required | نجمة الإلزام (عند عدم التمرير يُستنتَج من required في rules) | boolean \| string | `''` |
| rules | قواعد التحقق لهذا العنصر (تُدمَج مع rules الخاصة بـ form، وعنصره مقدَّم) | array | `[]` |

## تراجعات المنصة

- يُطلَق نص الخطأ عبر بث `validate` الخاص بـ form، ولا يقدّم form-item
  مدخل تحقق مستقل بنفسه

# FormItem

The smallest unit of a form: label (with the required asterisk) + content area + error copy. The context
is passed down by the parent `lh-form` via relations (label position / label style / model); the item's
own `rules` are merged with the form-level rules and then go through share's `validateFormField`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Name<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Name</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Email<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Email</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">Invalid email format</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="Name" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| prop | Field name (corresponds to a key of the form model / rules) | string | `''` |
| label | Label copy | string | `''` |
| required | Required asterisk (inferred from rules' required when omitted) | boolean \| string | `''` |
| rules | This item's validation rules (merged with the form rules; the item's own take precedence) | array | `[]` |

## On-device degradation

- The error copy is triggered by the form's `validate` broadcast; form-item itself does not expose an
  independent validation entry point

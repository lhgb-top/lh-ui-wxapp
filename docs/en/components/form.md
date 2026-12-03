# Form

Container component: wraps `lh-form-item` to provide label alignment / validation context; validation
rules go through share's `validateFormField` pure function. Form-field linkage is passed down via the
relations registry, with no need for provide/inject.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Name</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Name</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Count</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Remark</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Remark</span><input class="lh-input__inner" style="width: 100%;" placeholder="Optional"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="Name" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="Count">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">Submit</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: 'Please enter a name', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: 'Validation passed', icon: 'success' }))
      .catch(() => wx.showToast({ title: 'Validation failed', icon: 'none' }))
  },
})
```

Methods are exposed via `selectComponent`: `validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model | Form data object (validated jointly with form-item's prop) | object | `{}` |
| rules | Validation rules (keys are prop names) | object | `{}` |
| label-position | Label position (`right` / `left` / `top`) | string | `right` |
| label-width | Label width (numbers converted to px) | string \| number | `''` |
| inline | Inline form | boolean | `false` |

## On-device degradation

- Parity with uniapp: all validation goes through share core pure functions; zero duplication in this repo
- No outgoing events: validation results are carried by form-item's `__error` view

# Input

An input box with a floating label (the interaction matches Material 3 floating label, with behavior
aligned across platforms).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Username</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Please enter a username">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Remark</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Disabled state" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input label="Username" placeholder="Please enter a username" value="{{value}}" bind:input="onInput"></lh-input>
```

Controlled usage: write the value back in the `bind:input` callback (equivalent to vue3's v-model
semantics):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Label position

```xml
<lh-input label="Email" label-position="top"></lh-input>
<lh-input label="Verification code" label-position="left"></lh-input>
```

Supports `float` (default, floating) / `top` / `left` / `right` / `bottom`.

## Word count

```xml
<lh-input label="Remark" maxlength="{{20}}" show-word-limit></lh-input>
```

## Clearable / disabled / password

```xml
<lh-input label="Search" clearable></lh-input>
<lh-input label="Password" password></lh-input>
<lh-input label="Read-only" value="Not editable" disabled></lh-input>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Input value (controlled) | string | `''` |
| type | Native input type (text/number/idcard/digit) | string | `text` |
| size | Size | string | Global config or `medium` |
| label | Label copy | string | — |
| label-position | Label position | string | `float` |
| placeholder | Placeholder copy | string | — |
| password | Password mode | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `false` |
| show-word-limit | Show the word count | boolean | `false` |
| maxlength | Maximum length (-1 means unlimited) | number | — |
| minlength | Minimum length (used for the count display) | number | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| bind:input | Input | `{ value }` |
| bind:change | Value change (same as input) | `{ value }` |
| bind:focus | Focus | — |
| bind:blur | Blur | — |
| bind:clear | Clear button tap | — |

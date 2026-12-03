# InputTag

Enter a set of text values in tag form: submission / removal all go through share core pure functions
(`insertInputTag` / `removeInputTag` / `getInputTagClassNames` as the source of truth).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">水墨</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">丹青</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="Type, then press the keyboard's Done key">
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Type, then press the keyboard's Done key"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['水墨'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## Trigger key

`trigger` specifies how submission is triggered: `enter` (default, the soft keyboard's Done key),
`comma` (typing an ASCII comma submits), `space` (typing a space submits):

```xml
<lh-input-tag trigger="comma" placeholder="Type, then enter an ASCII comma"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="Type, then enter a space"></lh-input-tag>
```

## Limit / duplicate / readonly / disabled

```xml
<lh-input-tag max="{{3}}" placeholder="Up to 3 tags"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Read-only item']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Disabled item']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current tags | string[] | `[]` |
| trigger | Submission trigger key: `enter` / `comma` / `space` | string | `enter` |
| placeholder | Placeholder | string | `''` |
| max | Tag limit (a non-positive value means no limit) | number | `0` |
| allow-duplicate | Allow duplicate tags | boolean | `false` |
| readonly | Read-only (does not render the input box or the close buttons) | boolean | `false` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Tags changed | `{ value }` |
| change | Tags changed | `{ value }` |
| add | A single tag submitted | `{ tag }` |
| remove | A single tag removed | `{ tag }` |

## On-device degradation

- Keyboard navigation / backspace deleting the last tag is not wired up: the MP `<input>` has no key
  events — enter goes through `bindconfirm` (the soft keyboard's Done key), comma / space are decided
  from the last character of the input value; tag removal goes through `__tag-close` taps
- No transition animations are bound; aria attributes are not wired up (the MP accessibility attribute
  channel)

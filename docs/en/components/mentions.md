# Mentions

@ mention input: the mention context / candidate filtering / selected write-back all
go through share core pure functions (`getMentionContext` / `insertMention` /
`filterMentionOptions` as the source of truth).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Please @张三 review">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">张三</div>
    <div class="lh-mentions__option lh-mentions__option--selected">李四</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">赵六 (disabled)</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="Type @ to invoke the member list"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: '张三', value: 'zhangsan' },
      { label: '李四', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('Selected:', event.detail?.option)
  },
})
```

Type `@` at the end of the text to invoke the candidate panel; keep typing to filter
the candidates. share contract: what is written back to the text is
`prefix + label + a space` (a human-readable `@张三`); the machine identifier `value`
is emitted via the `select` event.

## Multiline

With `multiline` enabled, the input takes a textarea form:

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current text (including the @ fragment) | string | `''` |
| options | Candidate members (label is displayed and written back; value is the machine identifier; can be disabled) | array | `[]` |
| prefix | Trigger character | string | `@` |
| placeholder | Placeholder | string | `''` |
| disabled | Disabled | boolean | `false` |
| multiline | Multiline (textarea form) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:model-value | Text change | `{ value }` |
| change | Text change | `{ value }` |
| select | A candidate member is selected | `{ option }` |
| visible-change | Panel visibility | `{ visible }` |

## On-device degradation

- The cursor position cannot be read: the MP `<input>`'s bindinput does not carry
  the cursor position, so the end of the text is always treated as the cursor —
  only the "type @ at the end of the text" trigger form is supported; @ triggers
  from the middle of the text are not supported (the same policy as the uniapp MP
  branch)
- Keyboard navigation is not wired in (no keyboard events in MP); aria attributes
  are not wired in (no accessibility attribute channel in MP)
- The in-page transparent mask `__mask` and the suggestion list's scroll container
  `__options` are build-time patches (uniapp writes them as inline SFC styles; see
  the AGENTS.md red line 2 registration)

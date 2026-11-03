# Radio 单选框

选中规则（share `isRadioChecked` 真源）：`model-value` 用 `Object.is` 等于该项 `value`。

## 基础用法

```xml
<lh-radio label="选项 A" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="选项 B" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 该项的值 | any | — |
| label | 标签文案 | string | — |
| disabled | 禁用 | boolean | `false` |
| model-value | 当前选中值 | any | — |
| type | 语义类型（类名修饰） | string | `primary` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:change | 选中某项 | `{ value }` |

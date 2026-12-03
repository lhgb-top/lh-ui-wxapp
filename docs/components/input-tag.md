# InputTag 标签输入框

以标签形态录入一组文本：提交 / 删除全部走 share core 纯函数
（`insertInputTag` / `removeInputTag` / `getInputTagClassNames` 真源）。

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">水墨</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">丹青</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="输入后点键盘完成键">
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="输入后点键盘完成键"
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

## 触发键

`trigger` 指定提交方式：`enter`（默认，软键盘完成键）、`comma`（输入英文
逗号即提交）、`space`（输入空格即提交）：

```xml
<lh-input-tag trigger="comma" placeholder="输入后键入英文逗号"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="输入后键入空格"></lh-input-tag>
```

## 上限 / 重复 / 只读 / 禁用

```xml
<lh-input-tag max="{{3}}" placeholder="最多 3 个标签"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['只读项']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['禁用项']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前标签 | string[] | `[]` |
| trigger | 提交触发键 `enter` / `comma` / `space` | string | `enter` |
| placeholder | 占位符 | string | `''` |
| max | 标签上限（非正数不限制） | number | `0` |
| allow-duplicate | 允许重复标签 | boolean | `false` |
| readonly | 只读（不渲染输入框与关闭按钮） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 标签变化 | `{ value }` |
| change | 标签变化 | `{ value }` |
| add | 提交单个标签 | `{ tag }` |
| remove | 移除单个标签 | `{ tag }` |

## 端内降级

- 键盘导航 / backspace 删尾标签不接入：MP `<input>` 无按键事件，
  enter 走 `bindconfirm`（软键盘完成键），comma / space 走输入值尾字符
  判定；标签删除走 `__tag-close` 点击
- 过渡动效不绑定；aria 属性不接入（MP 无障碍属性通道）

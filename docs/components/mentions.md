# Mentions 提及

@ 提及输入框：提及上下文 / 候选过滤 / 选中写回全部走 share core 纯函数
（`getMentionContext` / `insertMention` / `filterMentionOptions` 真源）。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="请 @张三 审阅">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">张三</div>
    <div class="lh-mentions__option lh-mentions__option--selected">李四</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">赵六（禁用）</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="输入 @ 唤起成员列表"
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
    console.log('选中：', event.detail?.option)
  },
})
```

在文本尾部输入 `@` 唤起候选面板；继续输入过滤候选。share 契约：写回
文本的是 `prefix + label + 空格`（人可读的 `@张三`），机器标识 `value`
经 `select` 事件传出。

## 多行

`multiline` 开启后输入框为 textarea 形态：

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前文本（含 @ 片段） | string | `''` |
| options | 候选成员（label 展示与写回，value 机器标识；可 disabled） | array | `[]` |
| prefix | 触发字符 | string | `@` |
| placeholder | 占位符 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| multiline | 多行（textarea 形态） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 文本变化 | `{ value }` |
| change | 文本变化 | `{ value }` |
| select | 选中候选成员 | `{ option }` |
| visible-change | 面板显隐 | `{ visible }` |

## 端内降级

- 光标位置不可读取：MP `<input>` 的 bindinput 不携带光标位置，一律以
  文本末尾作为光标——仅支持「在文本尾部 @ 触发」的形态，光标中间位置
  的 @ 触发不支持（与 uniapp MP 分支同口径）
- 键盘导航不接入（MP 无键盘事件）；aria 属性不接入（MP 无障碍属性通道）
- 页内透明遮罩 `__mask` 与建议列表滚动容器 `__options` 为构建期补丁
  （uniapp 写在 SFC 内联样式，见 AGENTS.md 红线 2 登记）

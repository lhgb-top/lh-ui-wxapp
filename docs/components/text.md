# Text 文本

文本排版：级别（h1~h6 / p / caption）、语义色、布尔修饰、省略与复制，全部
走 share core 纯函数（`getTextClassNames` / `getEllipsisStyle` 真源）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">水墨风骨 · 一级标题</span>
    <span class="lh-text lh-text--h2">二级标题</span>
    <span class="lh-text lh-text--h3">三级标题</span>
    <span class="lh-text lh-text--p">正文（p，默认级别）</span>
    <span class="lh-text lh-text--caption">辅助说明小字（caption）</span>
    <span class="lh-text lh-text--secondary">次要文本</span>
    <span class="lh-text lh-text--success">成功文本</span>
    <span class="lh-text lh-text--strong">加粗</span>
    <span class="lh-text lh-text--mark">高亮标记</span>
    <span class="lh-text lh-text--code">代码形态</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-text level="h2">二级标题</lh-text>
<lh-text>正文（默认 p 级别）</lh-text>
<lh-text level="caption">辅助说明小字</lh-text>
```

## 语义颜色与布尔修饰

```xml
<lh-text type="secondary">次要文本</lh-text>
<lh-text type="success">成功文本</lh-text>
<lh-text type="warning">警告文本</lh-text>
<lh-text type="danger">危险文本</lh-text>

<lh-text strong="{{true}}">加粗</lh-text>
<lh-text italic="{{true}}">斜体</lh-text>
<lh-text underline="{{true}}">下划线</lh-text>
<lh-text mark="{{true}}">高亮标记</lh-text>
<lh-text code="{{true}}">代码形态</lh-text>
<lh-text disabled="{{true}}">禁用</lh-text>
```

## 文本省略

`ellipsis` 传 `true` 单行省略，传数值为多行省略行数（上限 10，超出按
share `getEllipsisRows` 口径钳制）：

```xml
<lh-text ellipsis="{{true}}">单行省略：这段文字较长，超出容器宽度后以省略号收尾。</lh-text>
<lh-text ellipsis="{{2}}">两行省略：这段文字较长，超出两行后以省略号收尾。</lh-text>
```

## 可复制

`copyable` 开启后渲染复制按钮（`bind:copy` 回调拿到实际写入的文本）：

```xml
<lh-text copyable="{{true}}" copy-text="待复制的文本内容" bind:copy="onCopy">
  带复制按钮的文本
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('已复制：', event.detail?.text ?? '')
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| level | 排版级别 `h1`~`h6` / `p` / `caption` | string | `p` |
| type | 语义颜色 `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | 加粗 | boolean | `false` |
| italic | 斜体 | boolean | `false` |
| underline | 下划线 | boolean | `false` |
| mark | 高亮标记 | boolean | `false` |
| code | 代码形态 | boolean | `false` |
| ellipsis | 省略：`true` 单行，数值为多行行数（上限 10） | boolean / number | `false` |
| copyable | 可复制 | boolean | `false` |
| copy-label | 复制按钮文案 | string | `复制` |
| copy-text | 复制内容（端内复制来源，见端内降级） | string | `''` |
| disabled | 禁用（复制按钮不渲染） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:copy | 复制成功（实际写入剪贴板后触发） | `{ text }` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 文本内容 |

## 端内降级

- `copy-text` 未传时回退空串并告警：MP 无插槽文本探测能力，默认插槽的文案
  量不到逻辑层，`copy-text` 为端内复制内容的唯一可靠来源
- expand / 折叠交互不接入（无 slot 内容测量能力）
- 省略 / 下划线修饰经构建期补丁落到 `.lh-text__content` text 节点
  （MP view 无文本装饰与省略渲染能力）；多行省略内联样式由 share
  `getEllipsisStyle` 产出（`-webkit-line-clamp`）
- aria 属性不接入（MP 无障碍属性通道）

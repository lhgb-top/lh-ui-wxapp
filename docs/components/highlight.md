# Highlight 关键词高亮

文本关键词高亮：把 `content` 按 `keywords`（数组或单字符串两种形态）切分成
命中段 / 普通段，命中段以 `lh-highlight__mark` 标记（家族令牌取色 + semibold），
普通段按纯文本渲染。服务搜索结果高亮、关键信息标注等场景。

> **平台差异（登记）**：本端无平台特化——分段 / 命中计数 / 截断 /
> 大小写归一全部复用 share core 纯函数（`splitByKeywords` 等）；wxml 无法调
> 函数，分段序列（`segments`）由 logic 层 `createLhHighlightViewState` 预算
> 后直传模板渲染。多关键词按长度降序匹配（最长优先，避免短词切割长词）。

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui 是一个跨端</span><span class="lh-highlight__mark">组件库</span><span>家族，双血脉架构</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>无命中关键词时保持纯文本（--plain）</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>搜索关键</span><span class="lh-highlight__mark">词高亮</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', '组件库']}}" />
<!-- 单字符串形态等价 -->
<lh-highlight content="{{longText}}" keywords="组件库" />
```

## 大小写敏感

默认大小写不敏感（命中比较走小写归一，命中段保留原文大小写）；
`case-sensitive` 开启后严格匹配：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 自定义命中样式

`highlight-class` 追加到命中段 `lh-highlight__mark` 之后，
`highlight-style` 作为命中段内联样式：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['文档站']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## 内容截断

`max-length` 超出截断并补省略号（截断后关键词仍参与分段）；
不传或传 `null` 表示不截断：

```xml
<lh-highlight content="{{longText}}" keywords="{{['组件库']}}" max-length="{{12}}" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文本内容 | `string` | `''` |
| keywords | 关键词（数组或单字符串两种形态） | `string \| string[]` | `[]` |
| case-sensitive | 大小写敏感（默认小写归一命中） | `boolean` | `false` |
| highlight-class | 命中标记自定义类名（追加到 `lh-highlight__mark` 之后） | `string` | `''` |
| highlight-style | 命中标记自定义内联样式 | `string` | `''` |
| max-length | 内容最大长度（超出截断补省略号；`null` 不截断） | `number \| null` | `null` |
| highlight-label | 无障碍标签（未传取展示内容前 40 字摘要） | `string` | `''` |

## 无障碍

根节点 `aria-role="text"` + `aria-label`：自定义标签（`highlight-label`）优先，
默认取展示内容（截断后）前 40 字摘要。组件无事件产出。

# Text 文字

文字排版：級別（h1~h6 / p / caption）、語義色、布林修飾、省略與複製，全部
走 share core 純函式（`getTextClassNames` / `getEllipsisStyle` 真源）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">水墨風骨 · 一級標題</span>
    <span class="lh-text lh-text--h2">二級標題</span>
    <span class="lh-text lh-text--h3">三級標題</span>
    <span class="lh-text lh-text--p">正文（p，預設級別）</span>
    <span class="lh-text lh-text--caption">輔助說明小字（caption）</span>
    <span class="lh-text lh-text--secondary">次要文字</span>
    <span class="lh-text lh-text--success">成功文字</span>
    <span class="lh-text lh-text--strong">加粗</span>
    <span class="lh-text lh-text--mark">高亮標記</span>
    <span class="lh-text lh-text--code">程式碼形態</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-text level="h2">二级标题</lh-text>
<lh-text>正文（默认 p 级别）</lh-text>
<lh-text level="caption">辅助说明小字</lh-text>
```

## 語義顏色與布林修飾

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

## 文字省略

`ellipsis` 傳 `true` 單行省略，傳數值為多行省略行數（上限 10，超出按
share `getEllipsisRows` 口徑鉗制）：

```xml
<lh-text ellipsis="{{true}}">单行省略：这段文字较长，超出容器宽度后以省略号收尾。</lh-text>
<lh-text ellipsis="{{2}}">两行省略：这段文字较长，超出两行后以省略号收尾。</lh-text>
```

## 可複製

`copyable` 開啟後渲染複製按鈕（`bind:copy` 回呼拿到實際寫入的文字）：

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| level | 排版級別 `h1`~`h6` / `p` / `caption` | string | `p` |
| type | 語義顏色 `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | 加粗 | boolean | `false` |
| italic | 斜體 | boolean | `false` |
| underline | 下劃線 | boolean | `false` |
| mark | 高亮標記 | boolean | `false` |
| code | 程式碼形態 | boolean | `false` |
| ellipsis | 省略：`true` 單行，數值為多行行數（上限 10） | boolean / number | `false` |
| copyable | 可複製 | boolean | `false` |
| copy-label | 複製按鈕文案 | string | `复制` |
| copy-text | 複製內容（端內複製來源，見端內降級） | string | `''` |
| disabled | 停用（複製按鈕不渲染） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| bind:copy | 複製成功（實際寫入剪貼簿後觸發） | `{ text }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 文字內容 |

## 端內降級

- `copy-text` 未傳時回退空串並告警：MP 無插槽文字探測能力，預設插槽的文案
  量不到邏輯層，`copy-text` 為端內複製內容的唯一可靠來源
- expand / 摺疊互動不接入（無 slot 內容測量能力）
- 省略 / 下劃線修飾經構建期修補落到 `.lh-text__content` text 節點
  （MP view 無文字裝飾與省略渲染能力）；多行省略內聯樣式由 share
  `getEllipsisStyle` 產出（`-webkit-line-clamp`）
- aria 屬性不接入（MP 無障礙屬性通道）

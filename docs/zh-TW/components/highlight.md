# Highlight 文本高亮

文本關鍵詞高亮：把 `content` 按 `keywords`（陣列或單字串兩種形態）切分成
命中段 / 普通段，命中段以 `lh-highlight__mark` 標記（家族令牌取色 + semibold），
普通段按純文本渲染。服務搜尋結果高亮、關鍵資訊標註等場景。

> **平台差異（登記）**：本端無平台特化——分段 / 命中計數 / 截斷 /
> 大小寫歸一全部複用 share core 純函式（`splitByKeywords` 等）；wxml 無法呼叫
> 函式，分段序列（`segments`）由 logic 層 `createLhHighlightViewState` 預算
> 後直傳範本渲染。多關鍵詞按長度降序匹配（最長優先，避免短詞切割長詞）。

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui 是一個跨端</span><span class="lh-highlight__mark">元件庫</span><span>家族，雙血脈架構</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>無命中關鍵詞時保持純文本（--plain）</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>搜尋關鍵</span><span class="lh-highlight__mark">詞高亮</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', '组件库']}}" />
<!-- 单字符串形态等价 -->
<lh-highlight content="{{longText}}" keywords="组件库" />
```

## 大小寫敏感

預設大小寫不敏感（命中比較走小寫歸一，命中段保留原文大小寫）；
`case-sensitive` 開啟後嚴格匹配：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 自訂命中樣式

`highlight-class` 追加到命中段 `lh-highlight__mark` 之後，
`highlight-style` 作為命中段內聯樣式：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['文档站']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## 內容截斷

`max-length` 超出截斷並補省略號（截斷後關鍵詞仍參與分段）；
不傳或傳 `null` 表示不截斷：

```xml
<lh-highlight content="{{longText}}" keywords="{{['组件库']}}" max-length="{{12}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| content | 文本內容 | `string` | `''` |
| keywords | 關鍵詞（陣列或單字串兩種形態） | `string \| string[]` | `[]` |
| case-sensitive | 大小寫敏感（預設小寫歸一命中） | `boolean` | `false` |
| highlight-class | 命中標記自訂類別名（追加到 `lh-highlight__mark` 之後） | `string` | `''` |
| highlight-style | 命中標記自訂內聯樣式 | `string` | `''` |
| max-length | 內容最大長度（超出截斷補省略號；`null` 不截斷） | `number \| null` | `null` |
| highlight-label | 無障礙標籤（未傳取展示內容前 40 字摘要） | `string` | `''` |

## 無障礙

根節點 `aria-role="text"` + `aria-label`：自訂標籤（`highlight-label`）優先，
預設取展示內容（截斷後）前 40 字摘要。元件無事件產出。

# Tooltip 提示

點選/長按目標元素彈出文字提示。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">這是一段提示文案</span>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tooltip content="这是一段提示文案" placement="top">
  <lh-button size="small">上方提示</lh-button>
</lh-tooltip>
```

點選與長按走同一顯隱守衛；觸發器根固定 inline-block 收縮到內容寬度。

## 最大寬度

```xml
<lh-tooltip content="文案较长时通过 max-width 压缩换行。" max-width="160"></lh-tooltip>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| content | 文案 | string | — |
| placement | 彈出方位（share 12 方位） | string | `top` |
| trigger | 觸發方式（端上：click / 長按；hover 降級為點選） | string | `click` |
| max-width | 最大寬度 | string / number | — |
| disabled | 停用 | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| visible-change | 顯隱變化（單一事件，非 show/hide 拆分） | `{ visible }` |

::: tip 端內差異
effect 固定 dark（同 uniapp 端）；顯隱延遲僅 H5 hover/focus 生效，
click 立即回應。
:::

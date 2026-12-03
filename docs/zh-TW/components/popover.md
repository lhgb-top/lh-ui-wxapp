# Popover 彈出框

點選/hover 元素彈出氣泡，承載較豐富的內容。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">標題</div>
      <div class="lh-popover__content">這是一段氣泡內容。</div>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-popover title="标题" placement="top">
  <lh-button size="small">点击弹出</lh-button>
  <view slot="content">这是一段气泡内容。</view>
</lh-popover>
```

觸發器在預設插槽；氣泡內容放 `content` 具名插槽。彈層走 root-portal +
兩幀非同步度量（方位翻轉 + 箭頭指向觸發器中心）。

## 方位 / 寬度 / 箭頭

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| placement | 彈出方位（share 12 方位） | string | `top` |
| trigger | 觸發方式（hover / focus 端上降級為點選） | string | `click` |
| width | 彈層寬度 | string / number | — |
| title | 標題 | string | — |
| visible | 是否顯示（受控） | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| arrow | 顯示箭頭 | boolean | `true` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |
| content | 氣泡內容 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:visible | 顯隱變化 | `{ value }` |
| show / hide | 顯隱 | — |

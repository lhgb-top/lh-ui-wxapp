# Popconfirm 氣泡確認

點選元素彈出氣泡確認框，承載中等風險的即時確認操作。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">確定刪除該條記錄嗎？</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-popconfirm
  title="确定删除该条记录吗？"
  confirm-text="删除"
  cancel-text="再想想"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">删除</lh-button>
</lh-popconfirm>
```

彈層走 root-portal + 兩幀非同步度量（share computePosition 方位翻轉），
頁內透明遮罩處理點選外部關閉（**遮罩關閉不發 cancel**）。

## 語義類型

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 確認內容 | string | — |
| type | 語義類型（`info` / `warning` / `danger`） | string | `warning` |
| placement | 彈出方位（share 12 方位） | string | `top` |
| trigger | 觸發方式（hover / focus 端上降級為點選） | string | `click` |
| visible | 是否顯示（受控） | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| show-icon | 展示語義圖示 | boolean | `true` |
| confirm-text | 確認按鈕文案 | string | `确定` |
| cancel-text | 取消按鈕文案 | string | `取消` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:visible | 顯隱變化 | `{ value }` |
| confirm | 點選確認 | — |
| cancel | 點選取消（遮罩關閉不發） | — |
| show / hide | 顯隱 | — |

# Progress 進度條

展示操作進度：線性軌道 + 百分比文字。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## 狀態

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

`percentage` 達到 100 時自動視為 `success`。

## 自訂顏色與線寬

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| percentage | 進度百分比（0-100，自動鉗制） | number | `0` |
| type | 型別（`circle` 端上降級為 `line`） | string | `line` |
| status | 狀態（`normal` / `success` / `warning` / `exception`） | string | `normal` |
| color | 進度條顏色（字串；函式形態端上不支援） | string | — |
| stroke-width | 線條寬度（px） | number | `6` |
| width | circle 畫布寬度（line 形態不消費） | number | `126` |
| show-text | 展示文字 | boolean | `true` |

::: tip 端內降級
小程式範本不支援 SVG，`type="circle"` 降級為 line 渲染（與 uniapp 小程式端一致）；
自訂文字格式化（`format`）與函式顏色（`color`）因資料繫結不能傳函式而不支援。
:::

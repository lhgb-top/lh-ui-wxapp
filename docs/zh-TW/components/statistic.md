# Statistic 統計數值

展示統計數值：標題、前綴、精度格式化的數值與後綴。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">活躍使用者</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">成交額</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">萬</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-statistic title="活跃用户" value="1234567"></lh-statistic>
<lh-statistic title="成交额" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## 超大數

`value` 傳純數字字串時走字串格式化路徑，超出 `Number.MAX_SAFE_INTEGER` 也不丟精度：

```xml
<lh-statistic title="雪花 ID 计数" value="9007199254740993"></lh-statistic>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（數值上方一行） | string | — |
| value | 統計數值（字串可承載超大數） | string / number | `0` |
| precision | 數值精度（小數位數） | number | `0` |
| separator | 千位分隔符（空串不分組） | string | `,` |
| prefix | 前綴（如 ¥） | string | — |
| suffix | 後綴（如單位） | string | — |

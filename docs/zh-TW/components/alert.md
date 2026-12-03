# Alert 警告提示

靜態展示警告資訊：語意圖示、標題、描述與可選關閉操作。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">資訊提示</div>
        <div class="lh-alert__description">這是一條 info 型別的警告。</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">成功提示</div>
        <div class="lh-alert__description">操作已成功完成。</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-alert type="info" title="信息提示" description="这是一条 info 类型的警告。"></lh-alert>
<lh-alert type="success" title="成功提示"></lh-alert>
<lh-alert type="warning" title="警告提示"></lh-alert>
<lh-alert type="danger" title="错误提示"></lh-alert>
```

## 圖示與樸素風格

```xml
<lh-alert type="info" show-icon title="带图标"></lh-alert>
<lh-alert type="success" show-icon plain title="朴素 + 图标"></lh-alert>
```

## 可關閉

```xml
<lh-alert type="warning" closable title="可关闭的警告" bind:close="onAlertClose"></lh-alert>
```

點選關閉節點後元件內建隱藏並觸發 `close` 事件。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 語意型別（`info` / `success` / `warning` / `danger`） | string | `info` |
| title | 標題（存在時追加 `--with-title`） | string | — |
| closable | 可關閉（渲染關閉節點） | boolean | `false` |
| show-icon | 展示語意圖示 | boolean | `false` |
| plain | 樸素風格 | boolean | `false` |
| close-label | 關閉節點的無障礙文案 | string | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 描述內容 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| close | 點選關閉節點時觸發（元件同時內建隱藏） | — |

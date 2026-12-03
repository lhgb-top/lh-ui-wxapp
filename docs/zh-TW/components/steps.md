# Steps 步驟條

引導使用者按照流程完成任務的導覽列。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">填寫資訊</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">確認資訊</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">支付完成</view></div></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="填写信息" description="表单必填项"></lh-step>
  <lh-step title="确认信息" description="核对订单"></lh-step>
  <lh-step title="支付完成" description="等待发货"></lh-step>
</lh-steps>
```

橫向折行的行末項連接線由 `--line-last` 摘除（子項自度量上報，度量失敗降級為不掛）。

## 縱向

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="创建项目" description="2026-11-03"></lh-step>
  <lh-step title="首版交付" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| current | 目前步驟序號（0 起） | number | `0` |
| direction | 方向（`horizontal` / `vertical`） | string | `horizontal` |
| clickable | 步驟可點選切換 | boolean | `false` |
| status | 目前步驟的狀態覆蓋（`process` / `finish` / `error` / `wait`） | string | — |

## Step.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題 | string | — |
| description | 描述文案 | string | — |
| icon | 自訂圖示（文字字形；預設 `✓` / `✕` / 序號） | string | — |

## Steps.events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:current | 可點選切換時回傳 | `{ value }` |
| change | 可點選切換時觸發 | `{ current }` |

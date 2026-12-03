# Result 結果頁

結果回饋頁：狀態圖示 + 標題 + 副標題 + 額外區（預設插槽），類別名與預設
圖示全部走 share core 純函式（`getResultClassNames` /
`getResultIconName` 真源）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">提交成功</div>
      <div class="lh-result__subtitle">您的申請已提交，預計 3 個工作天內完成審核</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">提交失敗</div>
      <div class="lh-result__subtitle">網路異常，請稍後重試</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-result
  status="success"
  title="提交成功"
  sub-title="您的申请已提交，预计 3 个工作日内完成审核"
>
  <lh-button type="primary" bind:click="onBack">返回首页</lh-button>
</lh-result>
```

## 四種狀態

```xml
<lh-result status="success" title="成功"></lh-result>
<lh-result status="warning" title="注意"></lh-result>
<lh-result status="info" title="信息提示"></lh-result>
<lh-result status="error" title="错误"></lh-result>
```

未傳 `icon` 時按狀態回退預設圖示（check / warning / error / info，
share `getResultIconName` 真源）。

## 自訂圖示

`icon` 傳 icon-map 內字形名（空串 = 無圖示）：

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="自定义图标"></lh-result>
<lh-result status="success" icon="" title="无图标"></lh-result>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| status | 狀態 `success` / `warning` / `info` / `error` | string | `info` |
| icon | 自訂圖示名（icon-map 內字形；空串 = 無圖示） | string | — |
| icon-size | 圖示字級（px） | number | `64` |
| title | 標題 | string | `''` |
| sub-title | 副標題 | string | `''` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 額外區（操作按鈕等） |

## 端內降級

- 圖示僅支援 iconfont 字形（share 圖示集的 MP 可用子集），自訂 `icon`
  須為 icon-map 內字形名，否則渲染為空字形
- aria 屬性不接入（MP 無障礙屬性通道）

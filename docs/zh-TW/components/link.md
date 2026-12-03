# Link 連結

文字連結：語義色 + 下劃線形態走 share core 純函式（`getLinkClassNames`
真源）。端內無 `href` 導覽語義，點選統一走 `bind:click` 交業務層。

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">預設連結</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">主要</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">成功</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">警告</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">危險</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">資訊</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">常駐下劃線</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">停用</span></span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-link bind:click="onClick">查看详情</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: '链接点击（交业务层处理）', icon: 'none' })
  },
})
```

## 語義類型

```xml
<lh-link type="primary" bind:click="onClick">主要</lh-link>
<lh-link type="success" bind:click="onClick">成功</lh-link>
<lh-link type="warning" bind:click="onClick">警告</lh-link>
<lh-link type="danger" bind:click="onClick">危险</lh-link>
<lh-link type="info" bind:click="onClick">信息</lh-link>
```

## 下劃線形態

```xml
<lh-link type="primary" underline="always">常驻下划线</lh-link>
<lh-link type="primary" underline="none">无下划线</lh-link>
<lh-link type="primary" underline="hover">默认（端上无悬停）</lh-link>
```

## 停用

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">禁用链接</lh-link>
```

停用態不觸發 `bind:click`。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 語義類型 `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | 下劃線形態 `always` / `hover` / `none` | string | `hover` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| bind:click | 點選（停用態不觸發） | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 連結文案 |
| prefix | 前置圖示位 |
| suffix | 後置圖示位 |

## 端內降級

- `href` / `target` 不接入：MP 無 `a` 標籤的導覽語義，點選統一走
  `bind:click` 事件交業務層（同 uniapp MP 口徑）
- hover 下劃線形態端上不生效（無懸停語義）：預設 hover 形態渲染為
  無下劃線，`always` / `none` 修飾類經構建期修補落到 `.lh-link__text`
  text 節點（view 無文字裝飾渲染能力）
- aria 屬性不接入（MP 無障礙屬性通道）

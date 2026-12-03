# PullRefresh 下拉重新整理

下拉重新整理：手勢狀態機 pulling → loosing → loading → success，位移換算與
狀態機全部消費 `@lh-ui/share/lib/core/pull-refresh/logic` 純邏輯。本端捲動
載體是元件自渲染的 scroll-view（`refresher-enabled` 系列 prop，不手寫手勢）。

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">條目 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">條目 2</div>
    <div style="padding: 10px 0;">條目 3</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

> **平台差異（登記）**：uniapp/wxapp 用 scroll-view refresher 事件對應；
> alipay 端無 refresher，降級為頁面級 `onPullDownRefresh`（登記頁面級用法）；
> web 三端為 touch 手勢。

## 基礎用法

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">条目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## 自訂頭部

`head` 具名插槽替換預設文案提示：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>下拉刷新</text></view>
  <view>内容</view>
</lh-pull-refresh>
```

## 停用

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 重新整理中（受控） | `boolean` | `false` |
| head-height | 頭部高度 / 觸發閾值 px（對應 refresher-threshold） | `number` | `50` |
| pulling-text | 下拉提示（未傳走語言包 pullRefresh.pulling） | `string` | `''` |
| loosing-text | 釋放提示（未傳走語言包 pullRefresh.loosing） | `string` | `''` |
| loading-text | 重新整理中提示（未傳走語言包 pullRefresh.loading） | `string` | `''` |
| success-text | 成功提示（未傳走語言包 pullRefresh.success） | `string` | `''` |
| disabled | 停用下拉（refresher-enabled=false） | `boolean` | `false` |
| aria-label | 無障礙名稱 | `string` | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| input | 重新整理態變化（觸發時回寫 true；v-model 路徑） | `{ value }` |
| refresh | 到頂觸發重新整理（使用方拉資料後置 model-value=false） | — |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 頁面內容 |
| head | 自訂頭部 |

## 無障礙

根節點 `aria-busy` 反映重新整理中；`aria-label` 未傳時為空。

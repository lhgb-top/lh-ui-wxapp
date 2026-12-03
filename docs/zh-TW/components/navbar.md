# Navbar 頂部導覽列

應用級頂部導覽：中間標題 + 左 / 右操作（文字與圖示可同顯）。fixed 固定
頂部時自動佔位防塌陷（佔位高度 44px，與 styles 令牌同值）。事件
`left-click` / `right-click` 由內層 `catchtap` 拋出，使用方在回呼裡自行
`wx.navigateBack` 等導覽動作。

> **平台差異（登記）**：fixed 與佔位幾何由本端落地（share styles 的
> `--fixed` 修飾類 + `.lh-navbar__placeholder` 佔位視圖）；placeholder
> 缺省跟隨 fixed（share `resolveNavbarProps` 歸一）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>返回</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">lh-ui 元件庫</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>設定</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

`title` 為中間標題，`left-text` / `left-icon` 與 `right-text` /
`right-icon` 任一非空即渲染對應操作區：

```xml
<lh-navbar title="lh-ui 组件库" left-text="返回" left-icon="arrow-left" />
```

## 左 / 右操作事件

操作區 `catchtap` 拋 `left-click` / `right-click`（空 detail）：

```xml
<lh-navbar
  title="详情"
  left-text="返回"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## 固定頂部與佔位

`fixed` 固定頂部（z-index 1000，低於 floating-panel 與彈層堆疊），
`placeholder` 缺省跟隨 `fixed`（佔位防塌陷）；顯式 `placeholder="{{false}}`
則不佔位（自行管理版面配置）：

```xml
<lh-navbar title="固顶" fixed="{{true}}" />
<!-- 等價於 -->
<lh-navbar title="固顶" fixed="{{true}}" placeholder="{{true}}" />
```

## 底部分隔線

`bordered` 預設 `true`（底部分隔線）；`bordered="{{false}}" 關閉：

```xml
<lh-navbar title="无分隔线" bordered="{{false}}" />
```

## 自訂標題插槽

未傳 `title` 時預設插槽承載標題區內容：

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>自定义标题</text>
  </view>
</lh-navbar>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 中間標題 | string | `''` |
| left-text | 左側按鈕文字（與 left-icon 可同顯） | string | `''` |
| left-icon | 左側圖示名（iconfont 字形名） | string | `''` |
| right-text | 右側按鈕文字（與 right-icon 可同顯） | string | `''` |
| right-icon | 右側圖示名（iconfont 字形名） | string | `''` |
| bordered | 底部分隔線 | boolean | `true` |
| fixed | 固定頂部 | boolean | `false` |
| placeholder | fixed 時佔位防塌陷（缺省同 fixed） | boolean | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 標題區（未傳 title 時生效） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| left-click | 左側操作點選（showLeft 門控渲染） | — |
| right-click | 右側操作點選（showRight 門控渲染） | — |

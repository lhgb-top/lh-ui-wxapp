# Tabbar 底部標籤欄

應用級底部導覽：`items` 驅動的標籤項序列（圖示 + 文案 + 角標 / 圓點），
激活項受控（`model-value`，越界鉗制）。fixed 預設 `true`（z-index 1050，
高於 navbar 低於 floating-panel），placeholder 缺省 `true` 佔位防塌陷，
`safe-area-inset-bottom` 預設 `true` 留出底部安全區。不整合路由：切換拋
`select` + `update:model-value`，使用方在回呼裡自行 `wx.switchTab` 等。

> **平台差異（登記）**：圖示渲染為 iconfont 字形類（小程式範本不支援
> SVG，同 lh-icon 口徑）；激活態圖示 `activeIcon` 缺省回退 `icon`；
> 佔位幾何由本端落地（`.lh-tabbar__placeholder` 視圖，高度 50px 與
> share styles 令牌同值）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>首頁</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>發現</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>訊息</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>我的</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（角標與圓點為絕對定位）</p>

## 基礎用法

`items` 為標籤項列表，`model-value` 為激活下標（受控，越界鉗制）：

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '首页', icon: 'home' },
      { text: '发现', icon: 'find', activeIcon: 'find-fill' },
      { text: '消息', icon: 'message', dot: true },
      { text: '我的', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('切换到', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## 角標與圓點

`badge` 為數字角標（`>99` 顯示 `99+`），`dot` 為圓點提示；同傳時 `badge`
優先：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '消息', icon: 'message', badge: 120 },
    { text: '动态', icon: 'find', dot: true },
  ]}}"
/>
```

## 停用項

`disabled` 項置灰且點選無動作（不拋 `select`）：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '首页', icon: 'home' },
    { text: '禁用', icon: 'user', disabled: true },
  ]}}"
/>
```

## 非固頂形態

`fixed="{{false}}"` 時隨文件流渲染（無佔位）；`safe-area-inset-bottom`
控制底部安全區留白：

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 激活項下標（受控，越界鉗制） | number | `0` |
| items | 標籤項列表（見下表） | array | `[]` |
| fixed | 固定底部 | boolean | `true` |
| placeholder | fixed 時佔位防塌陷 | boolean | `true` |
| safe-area-inset-bottom | 底部安全區留白 | boolean | `true` |

### items 項

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| text | 標籤文案 | string |
| icon | 圖示名（iconfont 字形名） | string |
| activeIcon | 激活態圖示名（缺省用 icon） | string |
| dot | 圓點提示（與 badge 互斥，badge 優先） | boolean |
| badge | 數字角標（>99 顯示 99+；為 true 時顯示圓點） | number / true |
| disabled | 停用該項（置灰不可點選） | boolean |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| select | 切換標籤（停用項與重複激活不拋） | `{ index, item }` |
| update:model-value | 激活下標變化（受控通道） | `{ value }` |

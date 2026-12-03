# Dropdown 下拉選單

將動作或選單摺疊到下拉選單中。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">下拉選單 ▾</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">下拉菜单 ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">操作一</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>操作二</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>操作三</lh-dropdown-item>
  </view>
</lh-dropdown>
```

預設插槽承載觸發器；選單項放在 `menu` 具名插槽內。選單由 `lh-root-portal`
承載（兩幀非同步度量對齊 share computePosition），頁內透明遮罩處理點選外部關閉。

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## 觸發方式

```xml
<!-- hover / focus 端上降級為點選切換 -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu 由 longpress 承載 -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| trigger | 觸發方式（`click` / `hover` / `contextmenu`） | string | `click` |
| placement | 彈出方位（share 12 方位） | string | `bottom-start` |
| visible | 是否顯示（受控，`bind:update:visible` 回傳） | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| hide-on-click | 點選選單項後自動關閉 | boolean | `true` |
| popper-class | 彈層附加類別名 | string | — |
| max-height | 選單最大高度 | string / number | — |

## Dropdown-item.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| command | 指令值（點選時上拋） | string / number | — |
| disabled | 停用 | boolean | `false` |
| divided | 顯示分隔線 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:visible | 顯隱變化 | `{ value }` |
| command | 點選選單項 | `{ command }` |
| visible-change | 顯隱變化 | `{ visible }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器 |
| menu | 選單內容（lh-dropdown-item） |

::: tip 端內降級
觸發器捲出視區不自動收起（無統一捲動 / 尺寸變化監聽通道）；進出過渡不綁定。
:::

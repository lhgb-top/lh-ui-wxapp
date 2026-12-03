# Menu 導覽選單

為頁面和功能提供導覽的選單列表。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">工作台</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>元件庫</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">導覽批</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法（縱向內聯）

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">工作台</lh-menu-item>
  <lh-sub-menu index="1" title="组件库">
    <lh-menu-item index="1-2">基础组件</lh-menu-item>
    <lh-menu-item index="1-3">数据展示</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">导航批</lh-menu-item>
</lh-menu>
```

## 橫向（飛出面板）

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">首页</lh-menu-item>
  <lh-sub-menu index="components" title="组件">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

橫向 / 摺疊態的子選單由 `lh-root-portal` 承載飛出面板（兩幀非同步度量對齊
share computePosition），頁內透明遮罩處理點選外部關閉。

## Menu.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 活躍項 index（受控，`bind:update:model-value` 回傳） | string | — |
| mode | 模式（`horizontal` / `vertical`） | string | `vertical` |
| collapse | 摺疊（子選單改飛出面板） | boolean | `false` |
| default-openeds | 預設開啟的子選單 index 列表 | string[] | `[]` |
| openeds | 受控開啟列表（非空時啟用） | string[] | `[]` |
| unique-opened | 是否只保持一個子選單開啟 | boolean | `false` |

## Menu-item / Sub-menu.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| index | 唯一標識（必填） | string | — |
| title | 標題（sub-menu） | string | — |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 活躍項變化 | `{ value }` |
| select | 選取項 | `{ index, indexPath }` |
| update:openeds | 開啟列表變化（受控模式） | `{ value }` |
| open / close | 子選單展開 / 收起 | `{ index, indexPath }` |

::: tip 端內暫緩
巢狀 sub-menu（sub-menu 內再套 sub-menu）暫不支援：小程式 relations 無法
對同一目標同時宣告 parent 與 child 兩端。hover 展開僅 H5，本端一律點選切換。
:::

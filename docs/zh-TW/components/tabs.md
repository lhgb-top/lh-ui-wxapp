# Tabs 分頁

分隔內容上有關聯但屬於不同大類的內容區域。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>使用者</text></div>
      <div class="lh-tabs__tab"><text>角色</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">使用者管理內容</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="用户">用户管理内容</lh-tab-pane>
  <lh-tab-pane name="b" label="角色">角色配置内容</lh-tab-pane>
  <lh-tab-pane name="c" label="权限" disabled>权限内容</lh-tab-pane>
</lh-tabs>
```

頁籤頭由 `scroll-view`（scroll-x）承載防溢出；面板常駐渲染、以 `hidden` 顯隱。頁籤記錄由
`lh-tab-pane` 經 relations 註冊彙總（label 變化會通知容器重收）。

## 卡片與可關閉

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

`tab-remove` 觸發後由使用方移除對應 `lh-tab-pane` 節點。

## Tabs.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 活躍頁名（受控，`bind:update:model-value` 回傳） | string | — |
| type | 風格（`line` / `card`） | string | `line` |
| closable | 頁籤可關閉 | boolean | `false` |
| addable | 可新增 | boolean | `false` |
| tab-position | 頁籤頭位置（`top` / `bottom`） | string | `top` |

## Tab-pane.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| name | 頁名（唯一標識） | string | — |
| label | 頁籤頭文案 | string | — |
| disabled | 停用（頭部不可點選） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 活躍頁變化 | `{ value }` |
| tab-change | 活躍頁變化 | `{ name }` |
| tab-remove | 點選關閉按鈕 | `{ name }` |
| tab-add | 點選新增按鈕 | — |

::: tip 端內差異
鍵盤導覽（roving tabindex）不接入；plus 的 `lazy` / `before-leave` /
`editable` / `border-card` 不提供（與 uniapp 移植決策一致）。
:::

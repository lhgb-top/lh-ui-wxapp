# Tabs 标签页

分隔内容上有关联但属于不同大类的内容区域。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>用户</text></div>
      <div class="lh-tabs__tab"><text>角色</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">用户管理内容</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="用户">用户管理内容</lh-tab-pane>
  <lh-tab-pane name="b" label="角色">角色配置内容</lh-tab-pane>
  <lh-tab-pane name="c" label="权限" disabled>权限内容</lh-tab-pane>
</lh-tabs>
```

页签头由 `scroll-view`（scroll-x）承载防溢出；面板常驻渲染、以 `hidden` 显隐。页签记录由
`lh-tab-pane` 经 relations 注册汇总（label 变化会通知容器重收）。

## 卡片与可关闭

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

`tab-remove` 触发后由使用方移除对应 `lh-tab-pane` 节点。

## Tabs.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 活跃页签名（受控，`bind:update:model-value` 回传） | string | — |
| type | 风格（`line` / `card`） | string | `line` |
| closable | 页签可关闭 | boolean | `false` |
| addable | 可新增 | boolean | `false` |
| tab-position | 页签头位置（`top` / `bottom`） | string | `top` |

## Tab-pane.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 页签名（唯一标识） | string | — |
| label | 页签头文案 | string | — |
| disabled | 禁用（头部不可点击） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 活跃页变化 | `{ value }` |
| tab-change | 活跃页变化 | `{ name }` |
| tab-remove | 点击关闭按钮 | `{ name }` |
| tab-add | 点击新增按钮 | — |

::: tip 端内差异
键盘导航（roving tabindex）不接入；plus 的 `lazy` / `before-leave` /
`editable` / `border-card` 不提供（与 uniapp 移植决策一致）。
:::

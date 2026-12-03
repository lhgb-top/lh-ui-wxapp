# RootPortal 弹层承载

弹层内容承载容器：把弹层脱离页面节点树渲染，解决小程序组件树内 fixed
层级被父级 `overflow` / `z-index` 截断的问题。

> select / cascader / date-picker / time-picker / popover / popconfirm /
> drawer 等弹层组件已内部使用本组件，一般无需直接引入；自定义弹层时才需要。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">脱离页面树的弹层</div>
      <div style="font-size: 12px; color: #909399;">容器指针穿透，内容恢复交互</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">弹层内容</view>
</lh-root-portal>
```

容器固定 `position: fixed` 全屏 + `pointer-events: none`（点击穿透到页面），
弹层内容须在自身节点恢复 `pointer-events: auto` 才可交互。

## 承载机制

- 基础库 **≥ 2.25.2**：走微信原生 `<root-portal>`，内容真正脱离页面节点树。
- 低版本基础库：降级为页内 fixed view（不脱离页面树，层级靠 z-index 保证）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| z-index | 层级；不传或 ≤ 0 时由 overlay 模块自 2000 起递增分配 | number | `0` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 弹层内容（自行处理定位与 `pointer-events: auto`） |

## 端内降级

- 基础库 < 2.25.2 无原生 `<root-portal>`：内容不脱离页面树，若祖先节点
  存在 `overflow: hidden` / `transform` 仍可能截断弹层。
- 无事件、无样式源（share 无 root-portal 样式，wxss 由 build-styles 的
  COMPONENT_WXSS_PATCHES 注入，见 AGENTS.md 红线 2 例外登记）。

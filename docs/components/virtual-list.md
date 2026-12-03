# VirtualList 虚拟列表

定高虚拟列表：`scroll-view` 承载滚动视口 + phantom 撑总高 + window
translateY 开窗（share `computeRange` 真源）。`item-size` 声明式定高
（动态高度模式端上不接入，见降级）。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">项 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">项 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">项 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">项 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: '列表项 ' + (i + 1),
    })),
  },
})
```

项文案取 data 项的 `text` 字段（回退 `String(item)`）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据源（项文案取 text 字段，回退 String(item)） | array | `[]` |
| height | 容器高度（数字为 px） | number \| string | `300` |
| item-size | 定高模式的项高 | number | `40` |
| overscan | 过扫描项数 | number | `2` |

## 端内降级

- `itemSize` 动态高度不接入：函数无法跨 properties 传递，端上仅支持
  `item-size` 声明式定高（MP 无 ResizeObserver，与 uniapp MP 分支同口径）
- default 插槽自定义项模板不接入：MP 无作用域插槽，项内无法拿到
  index / item 数据，项文案走 text 字段

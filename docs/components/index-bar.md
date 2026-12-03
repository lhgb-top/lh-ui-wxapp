# IndexBar 索引栏

通讯录式索引栏：右侧字母索引 + 分组锚点定位。scroll-spy 激活换算
（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）全部消费
`@lh-ui/share/lib/core/index-bar/logic` 纯逻辑。本端滚动载体是组件
自渲染的 scroll-view（`scroll-into-view` 锚点定位 + `bindscroll` 驱动
scroll-spy；锚点度量走 createSelectorQuery 组件作用域）。

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">阿白</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">阿黄</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">柏舟</div>
      <div style="padding:10px 0;">薄荷</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

> **平台差异（登记）**：本端锚点定位统一 scroll-into-view、锚点度量走
> createSelectorQuery（组件作用域）；web 三端为 DOM scrollTo；uniapp
> 同为 scroll-view 载体；alipay 见其文档。

## 基础用法

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## 自定义高亮色

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>甲一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>乙一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>丙一</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| index-list | 索引项数组（未传默认 A-Z 26 项；空数组渲染无侧栏） | `string[] \| null` | A-Z |
| sticky | 锚点分组头吸顶（登记：本端保持 CSS 口径） | `boolean` | `true` |
| sticky-offset-top | 吸顶偏移 px（导航栏占位用） | `number` | `0` |
| highlight-color | 激活索引高亮色（未传取 indexBar.highlightColor 令牌） | `string` | — |

## Events

| 事件 | 说明 | 载荷 |
| --- | --- | --- |
| select | 点击 / 触摸侧栏索引项 | `{ index: string }` |

## Slots

| 名称 | 说明 | 载荷 |
| --- | --- | --- |
| default | 分组内容（lh-index-bar-group / lh-index-bar-item 对） | — |
| item | 自定义索引项渲染 | `index` |

## LhIndexBarGroup Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| index | 分组索引键（与 indexList 项对齐，必填） | `string` | — |

## LhIndexBarItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| disabled | 禁用（降低对比度） | `boolean` | `false` |

## 无障碍

根节点 `aria-role="navigation"` + `aria-label="索引栏"`。

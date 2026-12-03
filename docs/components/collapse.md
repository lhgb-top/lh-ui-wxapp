# Collapse 折叠面板

通过折叠面板收纳内容区域。激活键切换 / 手风琴 / 项类名全部走 share core
纯函数（`toggleCollapseKey` / `getCollapseItemClassNames` 真源）。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">一致性 Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">反馈 Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="一致性 Consistency" name="1">
    与现实生活一致：遵循用户习惯的语言和概念。
  </lh-collapse-item>
  <lh-collapse-item title="反馈 Feedback" name="2">
    控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作。
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('激活键变化：', event.detail?.value ?? [])
  },
})
```

非受控口径：`model-value` 非空时受控生效，否则以 `default-active-keys`
初始化内部状态；切换同时触发 `update:model-value` 与 `change`。

## 手风琴

`accordion` 开启后同时只保留一个激活项（允许全部收起）：

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="第一项" name="1">内容一</lh-collapse-item>
  <lh-collapse-item title="第二项" name="2">内容二</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` 为标题回退文案（`title` 插槽优先）；`name` 为项的唯一键，未传时
按 relations 序号兜底；`disabled` 禁用切换。

## Props —— Collapse

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 受控激活键（单值或数组；非空时受控生效） | string / number / array | `[]` |
| accordion | 手风琴（同时只保留一个激活项，允许零开） | boolean | `false` |
| default-active-keys | 初始激活键（非受控口径内部状态初值） | array | `[]` |

## Props —— CollapseItem

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（title 插槽的回退文案） | string | `''` |
| disabled | 禁用（不可切换） | boolean | `false` |
| name | 唯一键（未传时回退 relations 序号） | string / number | — |

## Events —— Collapse

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 激活键变化 | `{ value }` |
| change | 激活键变化 | `{ value }` |

## Events —— CollapseItem

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:click | 头部点击（禁用态不触发） | `{ key }` |

## Slots —— CollapseItem

| 插槽 | 说明 |
| --- | --- |
| default | 折叠内容 |
| title | 标题（回退 title prop） |

## 端内降级

- 高度过渡动画不接入：share 用 `grid-template-rows` 0fr/1fr 技巧做无 JS
  测高的高度过渡，端上内容区直接以 `wx:if` 开合（无动画），箭头旋转
  修饰类仍落地
- aria 属性不接入（MP 无障碍属性通道）

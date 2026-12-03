# Cascader 级联选择器

级联选择：每列一个 `scroll-view`（MP view 无可靠溢出滚动），展开路径由
内部 `expandedValues` 驱动；`filterable` 时弹层内为搜索结果列表。路径
文案 / 搜索 / 路径还原全部走 share core 纯函数。

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">中国 / 广东 / 深圳</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">中国 / 广东</span>
      <span class="lh-cascader__tag">中国 / 浙江</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: '浙江',
        children: [{ value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值（emit-path 时为路径数组） | array | `[]` |
| options | 级联数据 | array | `[]` |
| size | 尺寸 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 占位符 | string | `''` |
| readonly | 只读 | boolean | `false` |
| show-all-levels | 展示完整路径 | boolean | `true` |
| check-strictly | 选择任意一级（不强制叶子） | boolean | `false` |
| emit-path | 返回完整路径（false 只返回末级） | boolean | `true` |
| separator | 路径分隔符 | string | `/` |
| multiple | 多选（面板叶子项点击切换勾选、不关面板；值发末级数组；触发器 tags 展示） | boolean | `false` |
| cascading | 悬停展开（端上降级为点击展开） | boolean | `true` |
| collapse-tags | 折叠多余标签（端上简化为全量展示） | boolean | `false` |
| filterable | 可筛选 | boolean | `false` |
| item-config | 自定义字段映射 | object | — |
| placement | 弹出方位 | string | `bottom` |

## 端内降级

- `cascading` 悬停展开仅 H5，端上一律点击展开
- 多选交互与 uniapp 同构：面板叶子项点击切换勾选（不关面板）、触发器
  tags 展示（标签 ✕ 移除）、`collapse-tags` 开启时折叠为 1 条 + `+N`
  计数；面板项勾选态以 `--active` 修饰类承载（uniapp 为 checkbox，
  端上用样式类表达）

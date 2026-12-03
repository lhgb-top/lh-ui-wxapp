# TreeSelect 树选择器

select 触发器 + 内嵌 `lh-tree` 面板（`lh-root-portal` 承载 + 两帧度量 +
页内透明遮罩）。share core 没有 tree-select 模块，本组件为登记的胶水
组合：树的全部纯逻辑都在 lh-tree 里消费 core/tree 纯函数，本组件零拷贝
（与 uniapp 端同构对齐 plus 形态）。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">目录一 / 子目录 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: '一级节点 1', children: [{ key: '1-1', label: '二级节点 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

单选点节点即选中并关闭；多选（`multiple`）显示勾选框，值为勾选键
数组（父子级联）。触发器回显为已选键 label 以「、」拼接。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 树数据 | array | `[]` |
| model-value | 当前值（单选 string / 多选 string[]） | string \| string[] | `null` |
| multiple | 多选 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| placeholder | 占位文本 | string | `''` |

## 端内降级

- 面板 `wx:if` 控制：每次打开内嵌树重新挂载，以当前值作为
  `default-*-keys` 初值（端内树为非受控态）；占位文案默认固定中文

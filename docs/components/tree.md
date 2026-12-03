# Tree 树形控件

扁平渲染：`flattenTree` 按展开键展开成可见列表，缩进由内联 padding 承载
（`level × 18 + 8`）。勾选级联（父子联动 / check-strictly）走 share core
纯函数。虚拟化模式 `scroll-view` 承载 + 固定行高 34px 开窗。

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">目录一</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">子目录 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">子目录 1-2（已勾选）</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">目录二（禁用）</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: '一级节点 1', children: [{ key: '1-1', label: '二级节点 1-1' }] },
      { key: '2', label: '一级节点 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 树数据（`{key, label, children?, disabled?, isLeaf?}`） | array | `[]` |
| show-checkbox | 显示勾选框 | boolean | `false` |
| multiple | 多选（点击节点切换选中而非替换） | boolean | `false` |
| expand-on-click-node | 点击非叶子节点时展开/收起 | boolean | `false` |
| default-expanded-keys | 默认展开的键 | array | `[]` |
| default-selected-keys | 默认选中的键 | array | `[]` |
| default-checked-keys | 默认勾选的键 | array | `[]` |
| expanded-keys | 受控展开键（非 null 受控生效） | array | `null` |
| selected-keys | 受控选中键（非 null 受控生效） | array | `null` |
| checked-keys | 受控勾选键（非 null 受控生效） | array | `null` |
| check-strictly | 父子勾选不联动 | boolean | `false` |
| disabled | 整体禁用 | boolean | `false` |
| virtual | 大数据量虚拟化 | boolean | `false` |
| virtual-height | 虚拟化 scroll-view 高度（px） | number | `300` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| select | 选中变化 | `{ key, selectedKeys }` |
| check | 勾选变化 | `{ key, checkedKeys }` |
| expand | 展开变化 | `{ key, expanded, expandedKeys }` |
| node-click | 节点点击 | `{ key }` |

## 端内降级

- `lazy` 懒加载与 `load` 回调不接入（函数无法跨 properties 传递）
- 受控模式：`expanded-keys` / `selected-keys` / `checked-keys` 传非空
  数组即受控生效（切换仅发 `update:expanded-keys` 等事件，回写后视图
  由 observer 驱动）；不传（null）则以 `default-*-keys` 初始化内部
  状态（非受控口径）；`node` 具名插槽不接入（标签自绘）；键盘导航不接入

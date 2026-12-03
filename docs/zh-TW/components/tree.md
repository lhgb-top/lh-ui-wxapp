# Tree 樹狀元件

扁平渲染：`flattenTree` 按展開鍵展開成可見列表，縮排由內聯 padding 承載
（`level × 18 + 8`）。勾選級聯（父子聯動 / check-strictly）走 share core
純函式。虛擬化模式 `scroll-view` 承載 + 固定列高 34px 開窗。

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">目錄一</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">子目錄 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">子目錄 1-2（已勾選）</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">目錄二（停用）</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 樹資料（`{key, label, children?, disabled?, isLeaf?}`） | array | `[]` |
| show-checkbox | 顯示勾選框 | boolean | `false` |
| multiple | 多選（點選節點切換選取而非替換） | boolean | `false` |
| expand-on-click-node | 點選非葉子節點時展開/收起 | boolean | `false` |
| default-expanded-keys | 預設展開的鍵 | array | `[]` |
| default-selected-keys | 預設選取的鍵 | array | `[]` |
| default-checked-keys | 預設勾選的鍵 | array | `[]` |
| expanded-keys | 受控展開鍵（非 null 受控生效） | array | `null` |
| selected-keys | 受控選取鍵（非 null 受控生效） | array | `null` |
| checked-keys | 受控勾選鍵（非 null 受控生效） | array | `null` |
| check-strictly | 父子勾選不聯動 | boolean | `false` |
| disabled | 整體停用 | boolean | `false` |
| virtual | 大資料量虛擬化 | boolean | `false` |
| virtual-height | 虛擬化 scroll-view 高度（px） | number | `300` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| select | 選取變化 | `{ key, selectedKeys }` |
| check | 勾選變化 | `{ key, checkedKeys }` |
| expand | 展開變化 | `{ key, expanded, expandedKeys }` |
| node-click | 節點點選 | `{ key }` |

## 端內降級

- `lazy` Lazy 載入與 `load` 回呼不接入（函式無法跨 properties 傳遞）
- 受控模式：`expanded-keys` / `selected-keys` / `checked-keys` 傳非空
  陣列即受控生效（切換僅發 `update:expanded-keys` 等事件，回寫後視圖
  由 observer 驅動）；不傳（null）則以 `default-*-keys` 初始化內部
  狀態（非受控口徑）；`node` 具名插槽不接入（標籤自繪）；鍵盤導覽不接入

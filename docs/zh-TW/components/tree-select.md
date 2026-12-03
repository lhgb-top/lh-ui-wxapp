# TreeSelect 樹選擇

select 觸發器 + 內嵌 `lh-tree` 面板（`lh-root-portal` 承載 + 兩幀度量 +
頁內透明遮罩）。share core 沒有 tree-select 模組，本元件為登記的膠水
組合：樹的全部純邏輯都在 lh-tree 裡消費 core/tree 純函式，本元件零拷貝
（與 uniapp 端同構對齊 plus 形態）。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">目錄一 / 子目錄 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

單選點節點即選取並關閉；多選（`multiple`）顯示勾選框，值為勾選鍵
陣列（父子級聯）。觸發器回顯為已選鍵 label 以「、」拼接。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 樹資料 | array | `[]` |
| model-value | 當前值（單選 string / 多選 string[]） | string \| string[] | `null` |
| multiple | 多選 | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| placeholder | 佔位文字 | string | `''` |

## 端內降級

- 面板 `wx:if` 控制：每次開啟內嵌樹重新掛載，以當前值作為
  `default-*-keys` 初值（端內樹為非受控態）；佔位文案預設固定中文

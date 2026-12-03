# Select 選擇器

下拉選擇：觸發器（文案 / 清除 / 箭頭）+ 彈層（`lh-root-portal` 承載，兩幀
度量定位）+ 頁內透明遮罩（點選外部關閉）。面板內 `scroll-view` 承載選項，
`filterable` 時面板內含篩選輸入。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">選項一</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">請選擇</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '选项一', value: '1' },
      { label: '选项二', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值 | any | — |
| options | 選項（`{label, value, disabled?}`） | array | `[]` |
| size | 尺寸 | string | `''` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 佔位符 | string | `''` |
| filterable | 可篩選 | boolean | `false` |
| placement | 彈出方位 | string | `bottom` |

## 端內降級

- 過渡動效未綁定（進出態由 visible 開合直接承載）
- 鍵盤導覽不接入（MP 無鍵盤事件）

# Table 表格

MP 形態（對齊 uniapp 的 MP 分支）：外層 `scroll-view`（scroll-x）整表橫向
捲動 → 內層定寬 view → 表頭 + 表體 `scroll-view`（scroll-y）。多級表頭
與虛擬捲動全走 share core 純函式。

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">姓名</span>
        <span class="lh-table__cell" style="flex: 1;">城市</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">年齡</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">張三</span>
        <span class="lh-table__cell" style="flex: 1;">北京</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">李四</span>
        <span class="lh-table__cell" style="flex: 1;">上海</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">王五</span>
        <span class="lh-table__cell" style="flex: 1;">深圳</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '名称', width: 120 },
      {
        prop: 'info',
        label: '信息组',
        children: [
          { prop: 'age', label: '年龄', width: 100, sortable: true },
          { prop: 'city', label: '城市', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: '张三', age: 30, city: '北京' }],
  },
})
```

`columns.children` 設定即得多級表頭（無限巢狀，表頭按層級分列 grid
定位）；`sortable` 列點選表頭排序（無 → asc → desc → 無循環）；
`filters` 列顯示篩選觸發器（草稿 → 確定兩步提交）。

## 虛擬捲動

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

設定 `height` 後開啟虛擬捲動（表體 phantom 撐總高 + window translateY，
固定列高 `row-height`，share `computeRange` 開窗），適合成百上千列。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 列資料 | array | `[]` |
| columns | 行設定（`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`） | array | `[]` |
| height | 表體高度（設定後啟用虛擬捲動；數字為 px，字串為 CSS 長度。properties 宣告為 `type: null` 任意型別，數字/字串均可傳入） | number \| string | `null` |
| max-height | 非虛擬模式下的最大高度（同上口徑） | number \| string | `null` |
| row-height | 虛擬捲動列高 | number | `48` |
| stripe | 斑馬紋（範本按索引補 `--even` 類別） | boolean | `false` |
| border | 單元格描邊 | boolean | `false` |
| size | 尺寸 `small` / `default` / `large` | string | `default` |
| row-key | 列鍵欄位名 | string | `id` |
| default-sort-prop | 預設排序行 | string | `''` |
| default-sort-order | 預設排序方向 | string | — |
| default-filtered-values | 預設篩選狀態（鍵為行 prop） | object | `{}` |
| filtered-values | 受控篩選狀態（非 null 受控生效） | object | `null` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| sort-change | 排序變化 | `{ prop, order }` |
| filter-change | 篩選變化 | `{ prop, values }` |
| update:filtered-values | 篩選狀態變化 | `{ value }` |
| row-click | 列點選 | `{ row }` |

## 端內降級

- 固定行 sticky 剔除（`fixed` 修飾類仍輸出，但內聯偏移在端上不可靠，
  與 uniapp MP 分支同口徑）；行寬拖曳（resizable）與鍵盤步進不接入
- `sorter` / `formatter` / `filterMethod` 為函式，無法跨 properties 傳遞，
  不接入（排序走 share 預設比較，篩選按 prop 全等兜底）
- 受控 `filtered-values` 傳非 null 物件即受控生效（篩選僅發
  `update:filtered-values`，回寫後視圖由 observer 驅動），否則以
  `default-filtered-values` 初始化內部狀態；`slot` 自訂單元格不接入（單元格文案走
  `getCellValue`）；橫向捲動需葉子行全部可換算為 px（無寬 / 百分比
  行存在時內層不定寬，橫向捲動可能不生效，已登記平台限制）
- 文案走 share locales（`table.empty` / `table.filterReset` /
  `table.filterConfirm`），經 `<lh-config-provider locale="en-US">` 或
  `setLhConfig({ locale })` 切換，語言未命中回退中文兜底
- 篩選面板定位僅在開啟時度量一次，不隨頁面捲動 / 尺寸變化重定位
  （端上無統一捲動尺寸監聽通道，與 dropdown 同款口徑）；面板度量失敗時
  自動關閉並告警，避免「遮罩在、面板不可見」的不一致態

# Cascader 級聯選擇器

級聯選擇：每列一個 `scroll-view`（MP view 無可靠溢出捲動），展開路徑由
內部 `expandedValues` 驅動；`filterable` 時彈層內為搜尋結果列表。路徑
文案 / 搜尋 / 路徑還原全部走 share core 純函式。

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">中國 / 廣東 / 深圳</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">中國 / 廣東</span>
      <span class="lh-cascader__tag">中國 / 浙江</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值（emit-path 時為路徑陣列） | array | `[]` |
| options | 級聯資料 | array | `[]` |
| size | 尺寸 | string | `''` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 佔位符 | string | `''` |
| readonly | 唯讀 | boolean | `false` |
| show-all-levels | 展示完整路徑 | boolean | `true` |
| check-strictly | 選擇任意一級（不強制葉子） | boolean | `false` |
| emit-path | 傳回完整路徑（false 只傳回末級） | boolean | `true` |
| separator | 路徑分隔符 | string | `/` |
| multiple | 多選（面板葉子項點選切換勾選、不關面板；值發末級陣列；觸發器 tags 展示） | boolean | `false` |
| cascading | 懸停展開（端上降級為點選展開） | boolean | `true` |
| collapse-tags | 摺疊多餘標籤（端上簡化為全量展示） | boolean | `false` |
| filterable | 可篩選 | boolean | `false` |
| item-config | 自訂欄位映射 | object | — |
| placement | 彈出方位 | string | `bottom` |

## 端內降級

- `cascading` 懸停展開僅 H5，端上一律點選展開
- 多選互動與 uniapp 同構：面板葉子項點選切換勾選（不關面板）、觸發器
  tags 展示（標籤 ✕ 移除）、`collapse-tags` 開啟時摺疊為 1 條 + `+N`
  計數；面板項勾選態以 `--active` 修飾類承載（uniapp 為 checkbox，
  端上用樣式類表達）

# Transfer 穿梭框

雙列面板（左源 / 右目標）各帶全選頭 + 搜尋 + `scroll-view` 列表，中間
雙向移動按鈕。分區 / 勾選 / 全選 / 移動 / 過濾全部走 share core 純函式；
勾選框內嵌本倉 `lh-checkbox`。

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>源列表</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">選項一</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">選項二（停用）</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">選項三</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>目標列表</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">選項四</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: '备选项 1' }, { key: '2', label: '备选项 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` 為左側（源）鍵列表，移動後經 `update:model-value` /
`change` 回傳。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 全量資料（`{key, label, disabled?}`） | array | `[]` |
| model-value | 左側（源）鍵列表（受控） | array | `[]` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 源鍵列表變化 | `{ value }` |
| change | 移動完成 | `{ value, direction }` |

## 端內降級

- 鍵盤導覽不接入
- 面板標題走 share locales（`transfer.sourceTitle` / `transfer.targetTitle`），
  經 `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切換，語言未命中回退中文兜底；佔位 / 空狀態文案固定中文
- 全選框半選態：`lh-checkbox` 的 `indeterminate` 屬性承載（some 態渲染
  `--indeterminate` 半選樣式）

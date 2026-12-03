# Transfer 穿梭框

双列面板（左源 / 右目标）各带全选头 + 搜索 + `scroll-view` 列表，中间
双向移动按钮。分区 / 勾选 / 全选 / 移动 / 过滤全部走 share core 纯函数；
勾选框内嵌本仓 `lh-checkbox`。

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
          <span class="lh-transfer-panel__item-label">选项一</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">选项二（禁用）</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">选项三</span>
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
        <span>目标列表</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">选项四</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

`model-value` 为左侧（源）键列表，移动后经 `update:model-value` /
`change` 回传。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 全量数据（`{key, label, disabled?}`） | array | `[]` |
| model-value | 左侧（源）键列表（受控） | array | `[]` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 源键列表变化 | `{ value }` |
| change | 移动完成 | `{ value, direction }` |

## 端内降级

- 键盘导航不接入
- 面板标题走 share locales（`transfer.sourceTitle` / `transfer.targetTitle`），
  经 `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切换，语言未命中回退中文兜底；占位 / 空状态文案固定中文
- 全选框半选态：`lh-checkbox` 的 `indeterminate` 属性承载（some 态渲染
  `--indeterminate` 半选样式）

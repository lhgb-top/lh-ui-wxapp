# ActionSheet 動作面板

底部圓角卡片選單：`items` 列表（相鄰同 `group` 劃分為一組、停用、危險色、
二級說明）+ 頂部標題（可選）+ 取消按鈕（顯式空串隱藏）。顯隱受控
（`model-value`，同 dialog 口徑）；遮罩走本端 overlay 體系（全螢幕半透明，
`catchtouchmove` 捲動鎖同 dialog）。

> **平台差異（登記）**：遮罩 `.lh-action-sheet__overlay` 為構建期行內
> 補丁（share styles 只畫面板本體，遮罩由各端 overlay 體系承載）；
> 進出過渡由 `--visible` 修飾類的 transform 承載（share styles 真源）；
> `cancel-text` 預設走 share locales（`actionSheet.cancel`，未命中回退
> 「取消」）。

<div class="sim-frame">
  <!-- overlay 類別是 fixed 定位，模擬器內降級為局部絕對定位 -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">選擇操作</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">拍照</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">從相簿選擇</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">刪除</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">取消</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

`model-value` 受控顯隱；選擇項拋出 `select` + `update:model-value`，
取消按鈕拋出 `cancel` + `update:model-value`，遮罩點選
（`close-on-click-mask` 門控）拋出 `update:model-value`：

```xml
<lh-button type="primary" bind:click="open">打开动作面板</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="选择操作"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '拍照' },
      { name: '从相册选择' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('选择', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('取消')
  },
})
```

## 分組與停用

相鄰同 `group` 的項劃為一級（組間分隔線），跨組連續的 `index` 從 0
遞增；`disabled` 項置灰不回應；`color: 'danger'` 走危險色：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存图片', group: '操作' },
    { name: '分享', group: '操作' },
    { name: '删除', group: '操作', color: 'danger' },
    { name: '不可点', disabled: true },
  ]}}"
/>
```

## 二級說明與自訂色

`subname` 為次行灰字；`color` 傳字面量色值時行內落到文案節點
（`'danger'` 走修飾類）：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存', subname: '保存到本地相册' },
    { name: '置顶', color: '#B87800' },
  ]}}"
/>
```

## 取消按鈕

`cancel-text` 預設渲染「取消」（locales 兜底），顯式空串隱藏：

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="退出" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 顯隱（受控） | boolean | `false` |
| items | 動作項列表（見下表） | array | `[]` |
| title | 頂部標題 | string | `''` |
| cancel-text | 取消按鈕文案（空串隱藏，預設 locales 兜底「取消」） | string | — |
| close-on-click-mask | 點選遮罩關閉 | boolean | `true` |
| safe-area-inset-bottom | 底部安全區留白 | boolean | `true` |

### items 項

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| name | 展示名稱 | string |
| subname | 二級說明（次行灰字） | string |
| disabled | 停用該項（置灰不可點） | boolean |
| color | 文字色（`'danger'` 危險色約定，或字面量色值） | string |
| group | 分組 key（同 key 相鄰劃分為一組） | string |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| select | 選擇動作項（停用項不拋） | `{ index, item }` |
| cancel | 取消按鈕點選 | — |
| update:model-value | 顯隱變化（受控通道：選擇 / 取消 / 遮罩關閉） | `{ value }` |

# Collapse 折疊面板

透過摺疊面板收納內容區域。啟用鍵切換 / 手風琴 / 項類別名全部走 share core
純函式（`toggleCollapseKey` / `getCollapseItemClassNames` 真源）。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">一致性 Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">與現實生活一致：與現實生活的流程、邏輯保持一致，遵循使用者習慣的語言和概念。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">反馈 Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="一致性 Consistency" name="1">
    与现实生活一致：遵循用户习惯的语言和概念。
  </lh-collapse-item>
  <lh-collapse-item title="反馈 Feedback" name="2">
    控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作。
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('激活键变化：', event.detail?.value ?? [])
  },
})
```

非受控口徑：`model-value` 非空時受控生效，否則以 `default-active-keys`
初始化內部狀態；切換同時觸發 `update:model-value` 與 `change`。

## 手風琴

`accordion` 開啟後同時只保留一個啟用項（允許全部收起）：

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="第一项" name="1">内容一</lh-collapse-item>
  <lh-collapse-item title="第二项" name="2">内容二</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` 為標題回退文案（`title` 插槽優先）；`name` 為項的唯一鍵，未傳時
按 relations 序號兜底；`disabled` 停用切換。

## Props —— Collapse

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 受控啟用鍵（單值或陣列；非空時受控生效） | string / number / array | `[]` |
| accordion | 手風琴（同時只保留一個啟用項，允許零開） | boolean | `false` |
| default-active-keys | 初始啟用鍵（非受控口徑內部狀態初值） | array | `[]` |

## Props —— CollapseItem

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（title 插槽的回退文案） | string | `''` |
| disabled | 停用（不可切換） | boolean | `false` |
| name | 唯一鍵（未傳時回退 relations 序號） | string / number | — |

## Events —— Collapse

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 啟用鍵變化 | `{ value }` |
| change | 啟用鍵變化 | `{ value }` |

## Events —— CollapseItem

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| bind:click | 頭部點選（停用態不觸發） | `{ key }` |

## Slots —— CollapseItem

| 插槽 | 說明 |
| --- | --- |
| default | 摺疊內容 |
| title | 標題（回退 title prop） |

## 端內降級

- 高度過渡動畫不接入：share 用 `grid-template-rows` 0fr/1fr 技巧做無 JS
  測高的高度過渡，端上內容區直接以 `wx:if` 開合（無動畫），箭頭旋轉
  修飾類仍落地
- aria 屬性不接入（MP 無障礙屬性通道）

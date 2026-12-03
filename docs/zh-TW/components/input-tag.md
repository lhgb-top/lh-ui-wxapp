# InputTag 標籤輸入

以標籤形態錄入一組文本：提交 / 刪除全部走 share core 純函式
（`insertInputTag` / `removeInputTag` / `getInputTagClassNames` 真源）。

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">水墨</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">丹青</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="輸入後點鍵盤完成鍵">
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="输入后点键盘完成键"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['水墨'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## 觸發鍵

`trigger` 指定提交方式：`enter`（預設，軟鍵盤完成鍵）、`comma`（輸入英文
逗號即提交）、`space`（輸入空格即提交）：

```xml
<lh-input-tag trigger="comma" placeholder="输入后键入英文逗号"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="输入后键入空格"></lh-input-tag>
```

## 上限 / 重複 / 唯讀 / 停用

```xml
<lh-input-tag max="{{3}}" placeholder="最多 3 个标签"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['只读项']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['禁用项']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前標籤 | string[] | `[]` |
| trigger | 提交觸發鍵 `enter` / `comma` / `space` | string | `enter` |
| placeholder | 佔位符 | string | `''` |
| max | 標籤上限（非正數不限制） | number | `0` |
| allow-duplicate | 允許重複標籤 | boolean | `false` |
| readonly | 唯讀（不渲染輸入框與關閉按鈕） | boolean | `false` |
| disabled | 停用 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 標籤變化 | `{ value }` |
| change | 標籤變化 | `{ value }` |
| add | 提交單個標籤 | `{ tag }` |
| remove | 移除單個標籤 | `{ tag }` |

## 端內降級

- 鍵盤導航 / backspace 刪尾標籤不接入：MP `<input>` 無按鍵事件，
  enter 走 `bindconfirm`（軟鍵盤完成鍵），comma / space 走輸入值尾字元
  判定；標籤刪除走 `__tag-close` 點選
- 過渡動效不綁定；aria 屬性不接入（MP 無障礙屬性通道）

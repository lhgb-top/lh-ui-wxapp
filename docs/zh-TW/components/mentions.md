# Mentions @提及

@ 提及輸入框：提及上下文 / 候選過濾 / 選取寫回全部走 share core 純函式
（`getMentionContext` / `insertMention` / `filterMentionOptions` 真源）。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="請 @張三 審閱">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">張三</div>
    <div class="lh-mentions__option lh-mentions__option--selected">李四</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">趙六（停用）</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="输入 @ 唤起成员列表"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: '张三', value: 'zhangsan' },
      { label: '李四', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('选中：', event.detail?.option)
  },
})
```

在文字尾部輸入 `@` 喚起候選面板；繼續輸入過濾候選。share 契約：寫回
文字的是 `prefix + label + 空格`（人可讀的 `@張三`），機器標識 `value`
經 `select` 事件傳出。

## 多行

`multiline` 開啟後輸入框為 textarea 形態：

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 目前文字（含 @ 片段） | string | `''` |
| options | 候選成員（label 展示與寫回，value 機器標識；可 disabled） | array | `[]` |
| prefix | 觸發字元 | string | `@` |
| placeholder | 佔位符 | string | `''` |
| disabled | 停用 | boolean | `false` |
| multiline | 多行（textarea 形態） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 文字變化 | `{ value }` |
| change | 文字變化 | `{ value }` |
| select | 選取候選成員 | `{ option }` |
| visible-change | 面板顯隱 | `{ visible }` |

## 端內降級

- 游標位置不可讀取：MP `<input>` 的 bindinput 不攜帶游標位置，一律以
  文字結尾作為游標——僅支援「在文字尾部 @ 觸發」的形態，游標中間位置
  的 @ 觸發不支援（與 uniapp MP 分支同口徑）
- 鍵盤導覽不接入（MP 無鍵盤事件）；aria 屬性不接入（MP 無障礙屬性通道）
- 頁內透明遮罩 `__mask` 與建議列表捲動容器 `__options` 為構建期修補
  （uniapp 寫在 SFC 內聯樣式，見 AGENTS.md 紅線 2 登記）

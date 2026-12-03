# InputNumber 计数器

数字输入：`+/-` 控件 + 键盘输入草稿。范围约束与步进走 share core 纯函数。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值 | number \| null | `null` |
| min | 最小值 | number | `-Infinity` |
| max | 最大值 | number | `Infinity` |
| step | 步长 | number | `1` |
| step-strictly | 只能输入步长倍数 | boolean | `false` |
| precision | 数值精度 | number | — |
| disabled | 禁用 | boolean | `false` |
| size | 尺寸 | string | `''` |
| controls | 显示 +/- 控件 | boolean | `true` |
| placeholder | 占位符 | string | `''` |

## 端内降级

- 输入草稿在失焦 / 回车时提交，与 uniapp 同款两步提交

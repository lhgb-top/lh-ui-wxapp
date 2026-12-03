# Rate 评分

星级评分：整星点选，文案与回显走 share core 纯函数。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 分</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值（星数） | number | `0` |
| max | 最大星数 | number | `5` |
| allow-half | 半星（端上已降级为整星点选，见下） | boolean | `false` |
| readonly | 只读 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| character | 自定义字符 | string | `★` |
| show-score | 显示分数文案 | boolean | `false` |
| score-template | 分数模板（`{score}` 占位） | string | `{score}` |

## 端内降级

- `allow-half` 半星在端上降级为整星：MP 触摸事件无可靠半像素落点判定，
  点选即落在整星（与 uniapp 端 MP 分支同款降级）

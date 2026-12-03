# Slider 滑块

滑块：触摸拖拽 + 轨道点击最近端落位，百分比与填充走 share core 纯函数。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值 | number | `null` |
| min | 最小值 | number | `0` |
| max | 最大值 | number | `100` |
| step | 步长 | number | `1` |
| disabled | 禁用 | boolean | `false` |
| range | 区间模式（端上未接入） | boolean | `false` |
| show-input | 显示输入框（端上未接入） | boolean | `false` |
| size | 尺寸 | string | `''` |
| marks | 刻度标记 | object | `null` |

## 端内降级

- 拖动中不回写 `model-value`，松手提交（本地镜像承载拖拽）
- 轨道度量在首次交互前预热（异步 SelectorQuery 缓存）
- `range` / `show-input` / `marks` 端上未接入（MP 无可靠双滑柄与输入框联动）

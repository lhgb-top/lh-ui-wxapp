# ImagePreview 图片预览

图片预览：全屏查看图片列表，支持原生缩放与滑动。触发器由 default slot
包裹，点击即打开；也可经 `selectComponent` 调用 `open(index)` / `close()`
命令式控制。

> **平台差异（登记）**：本端**降级为 `wx.previewImage` 原生 API 薄壳**——
> web 三端自绘（portal + 手势 + 自绘 swiper）的形态不在本端交付，原生
> 预览免费获得缩放 / 滑动 / 双指能力。组件本身**不渲染遮罩 / swiper /
> 手势层**，根视图只是触发器包裹层（default slot）。下标换算（loop 回绕 /
> 边界钳制）、开合判定、下标文案、无障碍标签全部消费 share
> core/image-preview 纯函数；`swipe-duration` / `close-on-press-overlay` /
> `show-close` / `min-zoom` / `max-zoom` 为 **API 面对齐占位**，
> `wx.previewImage` 无对应能力，**本端不生效**。`close()` 无原生关闭 API：
> 置 `model-value = -1` 并触发 `close` 事件。

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具 / 真机 wx.previewImage 为准（上图仅结构示意）</p>

## 基础用法

`images` 为图片地址列表，`model-value` 为当前下标（`-1` = 关闭，
受控）。default slot 包裹触发器，点击即从当前下标打开：

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## 方法调用

经 `selectComponent` 调用 `open(index)` / `close()`：

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">打开第 2 张</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index 缺省取 0
}
```

`open(index)` 的下标经 share `resolveImagePreviewIndex` 归一：`loop=true`
（默认）时越界 / 负数按总数取模回绕，否则钳制到首 / 末张。

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| change | `open()` 成功打开后触发（原生预览切换不回调，受控回写由使用方跟进） | `{ index: number }` |
| close | `close()` 触发（`wx.previewImage` 无原生关闭回调） | `{}` |
| update:model-value | `open()` / `close()` 回写 modelValue 时触发（对齐 dialog / drawer 口径） | `{ value: number }` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| images | 图片地址列表（空数组时 `open()` 守卫不打开） | `string[]` | `[]` |
| model-value | 当前下标（受控；`-1` = 关闭） | `number \| null` | `-1` |
| loop | 循环翻页（作用于 `open(index)` 的下标归一） | `boolean` | `true` |
| show-index | 展示下标指示（本端不渲染自绘指示，仅产出 `indexText` 视图字段） | `boolean` | `true` |
| swipe-duration | 滑动动画时长 ms（**占位对齐 API 面，不生效**） | `number \| null` | `300` |
| close-on-press-overlay | 点击遮罩关闭（**占位对齐 API 面，不生效**） | `boolean` | `true` |
| show-close | 展示关闭按钮（**占位对齐 API 面，不生效**） | `boolean` | `true` |
| min-zoom | 双指缩放下限（**占位对齐 API 面，原生预览自管缩放，不生效**） | `number \| null` | `1` |
| max-zoom | 双指缩放上限（**占位对齐 API 面，原生预览自管缩放，不生效**） | `number \| null` | `3` |

## 方法

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| open | 打开原生预览（index 缺省取 0，loop 归一；空列表守卫告警不打开） | `(index?: number)` |
| close | 关闭（无原生关闭 API：置 modelValue = -1 并触发 close 事件） | — |

## 无障碍

根视图 `aria-role="button"` + `aria-label`（未传自定义标签时兜底
「图片预览 第 i / N 张」）；打开态由 share `getImagePreviewClassNames`
产出 `lh-image-preview--visible` 修饰（本端模板不渲染遮罩，类名仅作
开合态视图字段供使用方识别）。

# NoticeBar 公告栏

跑马灯播报：内容溢出容器时水平滚动（从右沿进、左沿出，无缝循环），
静止模式与多行堆叠亦支持。`closeable` 关闭按钮抛 `close` 后内部隐藏；
`replay` 方法可重播（抛 `replay` 并重新度量启动）。

> **平台差异（登记）**：MP 端滚动为 **setData 驱动**——web 端走 CSS
> animation / rAF，本端每 30ms 节拍推进 `speed` × 30 / 1000 px，几何
> （是否需要滚动、单轮时长、循环文本份数）全部由 share core/notice-bar
> 纯函数换算。**多行文案（`\n` 分隔）为静态堆叠**，滚动仅单行场景驱动
> （多行滚动在窄屏端无读屏意义，端内登记口径）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">系统公告：lh-ui 家族新增五个组件族成员，欢迎体验。</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（滚动为运行时行为）</p>

## 基础用法

`text` 为播报文案，`mode` 缺省 `roll`（内容溢出时滚动，速率 60px/s，
首播延迟 1000ms）：

```xml
<lh-notice-bar text="系统公告：lh-ui 家族新增五个组件族成员，欢迎体验。" />
```

## 左侧图标与关闭按钮

`left-icon` 为通告图标名（iconfont 字形名）；`closeable` 渲染右侧关闭
按钮，点击抛 `close` 后组件内部隐藏：

```xml
<lh-notice-bar
  text="可关闭的公告"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## 静止模式

`mode="none"` 时内容静止展示（不溢出时 roll 模式同样静止）：

```xml
<lh-notice-bar text="静止公告" mode="none" />
```

## 速率与首播延迟

`speed` 为滚动速率（px/s），`delay` 为首播延迟（ms）：

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## 重播

通过 `selectComponent` 拿到组件实例后调用 `replay` 方法（抛 `replay`
事件并重新度量启动滚动）：

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('重播')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## 多行文案

`\n` 分隔的文案逐行静态堆叠（端内登记口径，不滚动）：

```xml
<lh-notice-bar text="{{'第一行公告\n第二行公告'}}" mode="none" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 播报文案（`\n` 分隔多行时逐行渲染） | string | `''` |
| mode | 播报模式（`roll` 跑马灯 / `none` 静止） | string | `'roll'` |
| speed | 滚动速率 px/s | number | `60` |
| delay | 首次播放延迟 ms | number | `1000` |
| closeable | 右侧关闭按钮 | boolean | `false` |
| left-icon | 左侧通告图标名（iconfont 字形名） | string | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| close | 关闭按钮点击（内部隐藏） | — |
| replay | 重播（`replay` 实例方法触发） | — |

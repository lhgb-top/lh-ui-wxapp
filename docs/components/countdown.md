# Countdown 倒计时

实时倒计时：墙钟差值驱动（后台切换不漂移），支持受控直显与非受控自走两种模式，
格式化令牌 `DD / HH / mm / ss / S`。纯逻辑消费 `@lh-ui/share/lib/core/countdown/logic`。

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 受控直显

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // 归零回调
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 剩余毫秒（受控直显：组件不自驱动） | `number` | — |
| time | 非受控总时长 ms（挂载后 auto-start 自走） | `number` | — |
| format | 格式化串（令牌 `DD/HH/mm/ss/S`） | `string` | `'HH:mm:ss'` |
| auto-start | 非受控模式挂载后自动开始 | `boolean` | `true` |
| millisecond | 逐帧刷新（毫秒位显示时建议开启） | `boolean` | `false` |
| disabled | 禁用（灰化并暂停计时） | `boolean` | `false` |
| aria-label | 无障碍名称（未传取格式化文案） | `string` | — |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| change | 剩余毫秒变化（非受控每步回调） | `{ value }` |
| finish | 倒计时归零 | — |

## 无障碍

- 根元素 `aria-role="timer"`，可达名称取 `aria-label` 或格式化文案

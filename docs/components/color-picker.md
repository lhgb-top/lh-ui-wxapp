# ColorPicker 颜色选择器

颜色选择：饱和度板 + 色相 / 透明度滑杆（触摸拖拽实时提交）+ 预设色板 +
hex/rgb 输入。颜色换算 / 类名全部走 share core 纯函数
（`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb` 真源）。

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## 透明度 / 预设色板

`show-alpha` 开启透明度滑杆（棋盘格底）；`predefine` 传预设色数组
（hex / rgb 字符串，share `parseColorString` 解析，非法色跳过）：

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## 输出格式

`format` 支持 `hex`（默认）与 `rgb`；面板内输入框两步提交（键盘完成键 /
失焦），非法输入回退当前值：

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## 触摸拖拽

饱和度板 / 滑杆与 uniapp MP 分支同构：touchstart 记轴并预热度量、
touchmove 以 `touches[0]` 相对轨道矩形换算实时提交、touchend 收会话。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前颜色（hex / rgb 字符串，空串为未选） | string | `''` |
| format | 输出格式 `hex` / `rgb` | string | `hex` |
| show-alpha | 透明度滑杆 | boolean | `false` |
| predefine | 预设色板（hex / rgb 字符串数组） | array | `[]` |
| size | 尺寸 `small` / `medium` / `large` | string | `medium` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 未选时的占位文案 | string | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 颜色变化（拖拽实时 / 输入与色块提交时） | `{ value }` |
| change | 颜色变化 | `{ value }` |
| clear | 清空 | — |
| visible-change | 面板显隐 | `{ visible }` |

## 端内降级

- 饱和度板背景为当前色相的 hsl 纯色（uniapp MP 分支同款；「横向白→纯色、
  纵向透明→黑」双层渐变 share styles 无此规则，端上不私自补视觉，留
  share 侧统一补）
- 键盘微调（APG slider pattern）不接入：MP 无键盘事件，拖拽 / 色块 /
  输入为准
- aria 属性不接入（MP 无障碍属性通道）

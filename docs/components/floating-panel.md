# FloatingPanel 悬浮面板

底部悬浮面板：以锚点档位吸附高度，头部把手（或内容区整体）拖拽跟手，
松手吸附最近档位，服务筛选面板、详情补充、底部操作等场景。

> **平台差异（登记）**：root 节点 `position: fixed` 由 share styles
> `.lh-floating-panel` 提供（bottom: 0、left/right: 0），高度由内联
> style 承载（吸附档位的 px）；拖拽中叠加 `--dragging` 关闭高度过渡
> 跟手（share styles 的过渡交给 JS 驱动的拖拽态开关）。小程序只有
> touch 事件（无 pointer），`touches[0].clientY` 经 share
> `computeDragHeight` 换算面板高度；wxml 无法调函数，档位高度 /
> 类名 / 无障碍标签由 logic 层
> `createLhFloatingPanelViewState` 预算后直传模板。视口高度取
> `wx.getWindowInfo().windowHeight`（`getSystemInfoSync` 兜底），
> 受控优先：`model-value` 变化即重算面板高度。

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">页面内容</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>档位 0 · 高度 60px（默认锚点 [60, '40%']）</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">上拖升高 · 下拖收低 · 松手吸附最近档</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（上图仅结构示意）</p>

## 基础用法

默认锚点 `[60, '40%']`（40% 按视口高度换算 px），`model-value` 控制
当前吸附档位（受控，默认 0）。拖拽头部把手跟手，松手吸附最近档位并
广播 `change` / `heightChange`：

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>内容</view>
</lh-floating-panel>
```

## 自定义锚点

`anchors` 为数值 px 或 `'百分比'` 字符串（按视口高度换算），升序去重；
空数组回退默认 `[60, '40%']`：

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## 插槽

`default` 为面板内容；`header` 覆盖默认把手（不传时渲染
`lh-floating-panel__handle`）：

```xml
<lh-floating-panel>
  <view slot="header">点此拖拽</view>
  <view>内容</view>
</lh-floating-panel>
```

## 仅头部拖拽

`content-draggable=false` 时内容区为纯滚动容器，拖拽仅限头部把手：

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## 安全区与禁用

`safe-area-inset-bottom`（默认 true）叠加 `--safe-area` 底部留白；
`disabled` 禁用拖拽（面板固定在当前档位）：

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## 事件

| 事件 | 说明 | detail |
| --- | --- | --- |
| `update:model-value` | 松手吸附后回写受控档位 | `{ value: index }` |
| `change` | 吸附档位变化（松手产出） | `{ index }` |
| `heightChange` | 面板高度变化（松手产出） | `{ height }` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| anchors | 吸附高度数组（数值 px 或 '百分比'；空回退默认 `[60, '40%']`） | `Array<number \| string>` | `[]` |
| model-value | 当前吸附档位下标（受控，越界钳制） | `number \| null` | `0` |
| content-draggable | 内容区可拖拽（false 时仅头部） | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全区留白 | `boolean` | `true` |
| disabled | 禁用拖拽 | `boolean` | `false` |

## 无障碍

根节点 `aria-role="region"` + `aria-label`（兜底「悬浮面板 第 i / N 档」）。

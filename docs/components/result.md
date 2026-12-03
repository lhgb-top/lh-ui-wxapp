# Result 结果页

结果反馈页：状态图标 + 标题 + 副标题 + 额外区（默认插槽），类名与默认
图标全部走 share core 纯函数（`getResultClassNames` /
`getResultIconName` 真源）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">提交成功</div>
      <div class="lh-result__subtitle">您的申请已提交，预计 3 个工作日内完成审核</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">提交失败</div>
      <div class="lh-result__subtitle">网络异常，请稍后重试</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-result
  status="success"
  title="提交成功"
  sub-title="您的申请已提交，预计 3 个工作日内完成审核"
>
  <lh-button type="primary" bind:click="onBack">返回首页</lh-button>
</lh-result>
```

## 四种状态

```xml
<lh-result status="success" title="成功"></lh-result>
<lh-result status="warning" title="注意"></lh-result>
<lh-result status="info" title="信息提示"></lh-result>
<lh-result status="error" title="错误"></lh-result>
```

未传 `icon` 时按状态回退默认图标（check / warning / error / info，
share `getResultIconName` 真源）。

## 自定义图标

`icon` 传 icon-map 内字形名（空串 = 无图标）：

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="自定义图标"></lh-result>
<lh-result status="success" icon="" title="无图标"></lh-result>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| status | 状态 `success` / `warning` / `info` / `error` | string | `info` |
| icon | 自定义图标名（icon-map 内字形；空串 = 无图标） | string | — |
| icon-size | 图标字号（px） | number | `64` |
| title | 标题 | string | `''` |
| sub-title | 副标题 | string | `''` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 额外区（操作按钮等） |

## 端内降级

- 图标仅支持 iconfont 字形（share 图标集的 MP 可用子集），自定义 `icon`
  须为 icon-map 内字形名，否则渲染为空字形
- aria 属性不接入（MP 无障碍属性通道）

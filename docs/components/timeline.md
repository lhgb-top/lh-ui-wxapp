# Timeline 时间线

垂直展示时间流信息：每个节点由圆点、时间戳与内容组成。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">版本 0.1.0 发布</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">M-w6 数据展示批交付</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">版本 0.1.0 发布</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">M-w6 数据展示批交付</lh-timeline-item>
</lh-timeline>
```

## 语义类型与空心节点

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">主流程开始</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">校验通过</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">限流告警</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">回滚完成</lh-timeline-item>
</lh-timeline>
```

## 交替模式

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="左">第 1 项在左</lh-timeline-item>
  <lh-timeline-item timestamp="右">第 2 项在右</lh-timeline-item>
</lh-timeline>
```

交替侧由容器经 relations 自动计算（奇数序号靠右），末项自动去除轴线。

## Timeline.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| mode | 布局模式（`left` / `alternate`） | string | `left` |

## Timeline-item.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| timestamp | 时间戳文案 | string | — |
| type | 节点语义类型（`primary` / `success` / `warning` / `danger`） | string | — |
| hollow | 空心节点 | boolean | `false` |

## Timeline-item.slots

| 插槽 | 说明 |
| --- | --- |
| default | 节点内容 |
| dot | 自定义圆点内容 |

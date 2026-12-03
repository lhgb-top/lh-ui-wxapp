# Timeline 時間軸

垂直展示時間流資訊：每個節點由圓點、時間戳與內容組成。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">版本 0.1.0 發布</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">M-w6 資料展示批交付</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">版本 0.1.0 发布</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">M-w6 数据展示批交付</lh-timeline-item>
</lh-timeline>
```

## 語義類型與空心節點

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

交替側由容器經 relations 自動計算（奇數序號靠右），末項自動去除軸線。

## Timeline.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| mode | 版面配置模式（`left` / `alternate`） | string | `left` |

## Timeline-item.props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| timestamp | 時間戳文案 | string | — |
| type | 節點語義類型（`primary` / `success` / `warning` / `danger`） | string | — |
| hollow | 空心節點 | boolean | `false` |

## Timeline-item.slots

| 插槽 | 說明 |
| --- | --- |
| default | 節點內容 |
| dot | 自訂圓點內容 |

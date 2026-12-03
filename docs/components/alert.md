# Alert 警告提示

静态展示警告信息：语义图标、标题、描述与可选关闭操作。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">信息提示</div>
        <div class="lh-alert__description">这是一条 info 类型的警告。</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">成功提示</div>
        <div class="lh-alert__description">操作已成功完成。</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-alert type="info" title="信息提示" description="这是一条 info 类型的警告。"></lh-alert>
<lh-alert type="success" title="成功提示"></lh-alert>
<lh-alert type="warning" title="警告提示"></lh-alert>
<lh-alert type="danger" title="错误提示"></lh-alert>
```

## 图标与朴素风格

```xml
<lh-alert type="info" show-icon title="带图标"></lh-alert>
<lh-alert type="success" show-icon plain title="朴素 + 图标"></lh-alert>
```

## 可关闭

```xml
<lh-alert type="warning" closable title="可关闭的警告" bind:close="onAlertClose"></lh-alert>
```

点击关闭节点后组件内置隐藏并触发 `close` 事件。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 语义类型（`info` / `success` / `warning` / `danger`） | string | `info` |
| title | 标题（存在时追加 `--with-title`） | string | — |
| closable | 可关闭（渲染关闭节点） | boolean | `false` |
| show-icon | 展示语义图标 | boolean | `false` |
| plain | 朴素风格 | boolean | `false` |
| close-label | 关闭节点的无障碍文案 | string | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 描述内容 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| close | 点击关闭节点时触发（组件同时内置隐藏） | — |

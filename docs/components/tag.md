# Tag 标签

用于标记和选择的标签。

## 基础用法

```xml
<lh-tag type="primary">标签</lh-tag>
<lh-tag type="success">成功</lh-tag>
<lh-tag type="warning">警告</lh-tag>
<lh-tag type="danger">危险</lh-tag>
```

## 可关闭

```xml
<lh-tag closable type="primary" bind:close="onClose">可关闭</lh-tag>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 类型 | string | `default` |
| size | 尺寸 | string | 全局配置或 `medium` |
| closable | 可关闭 | boolean | `false` |
| disabled | 禁用（不触发 close） | boolean | `false` |
| round | 圆角 | boolean | `false` |
| hit | 描边形态 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:close | 关闭按钮点击 | — |

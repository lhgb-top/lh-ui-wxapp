# Descriptions 描述列表

以表格布局成组展示只读信息：标签 + 内容，支持多列与列跨度。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">账号信息</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">用户名</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">角色</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">维护者</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-descriptions
  title="账号信息"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '用户名', value: 'lhgb' },
      { label: '角色', value: '维护者' },
      { label: '仓库', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## 带边框

```xml
<lh-descriptions title="带边框" column="2" border items="{{items}}"></lh-descriptions>
```

条目按 `span` 归一化换行（缺省 1，超列宽钳制），最后一行不满时自动补位。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | string | — |
| column | 每行列数 | number | `3` |
| border | 展示边框 | boolean | `false` |
| items | 条目列表（`label` / `value` / `span`） | array | `[]` |

## Items 字段

| 字段 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 条目标签 | string | — |
| value | 条目内容 | string / number | — |
| span | 占据列数（缺省 1，超出 column 钳制） | number | — |

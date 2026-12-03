# Link 文字链接

文字链接：语义色 + 下划线形态走 share core 纯函数（`getLinkClassNames`
真源）。端内无 `href` 导航语义，点击统一走 `bind:click` 交业务层。

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">默认链接</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">主要</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">成功</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">警告</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">危险</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">信息</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">常驻下划线</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">禁用</span></span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-link bind:click="onClick">查看详情</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: '链接点击（交业务层处理）', icon: 'none' })
  },
})
```

## 语义类型

```xml
<lh-link type="primary" bind:click="onClick">主要</lh-link>
<lh-link type="success" bind:click="onClick">成功</lh-link>
<lh-link type="warning" bind:click="onClick">警告</lh-link>
<lh-link type="danger" bind:click="onClick">危险</lh-link>
<lh-link type="info" bind:click="onClick">信息</lh-link>
```

## 下划线形态

```xml
<lh-link type="primary" underline="always">常驻下划线</lh-link>
<lh-link type="primary" underline="none">无下划线</lh-link>
<lh-link type="primary" underline="hover">默认（端上无悬停）</lh-link>
```

## 禁用

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">禁用链接</lh-link>
```

禁用态不触发 `bind:click`。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 语义类型 `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | 下划线形态 `always` / `hover` / `none` | string | `hover` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:click | 点击（禁用态不触发） | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 链接文案 |
| prefix | 前置图标位 |
| suffix | 后置图标位 |

## 端内降级

- `href` / `target` 不接入：MP 无 a 标签到导航语义，点击统一走
  `bind:click` 事件交业务层（同 uniapp MP 口径）
- hover 下划线形态端上不生效（无悬停语义）：默认 hover 形态渲染为
  无下划线，`always` / `none` 修饰类经构建期补丁落到 `.lh-link__text`
  text 节点（view 无文本装饰渲染能力）
- aria 属性不接入（MP 无障碍属性通道）

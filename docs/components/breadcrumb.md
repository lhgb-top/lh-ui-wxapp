# Breadcrumb 面包屑

显示当前页面的路径，快速返回之前的任意层级。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">首页</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">组件</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">面包屑</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">首页</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">组件</lh-breadcrumb-item>
  <lh-breadcrumb-item>面包屑</lh-breadcrumb-item>
</lh-breadcrumb>
```

`to` 非空且非末项时渲染为可点击链接，点击走 `wx.navigateTo`。

## 折叠

`max-items` 控制最大展示项数（超出时折叠中间项并显示省略号按钮，点击展开）：

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>一级</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>六级（当前）</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| separator | 分隔符 | string | `/` |
| max-items | 最大展示项数（`< 2` 不折叠） | number | `0` |

## Breadcrumb-item.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| to | 跳转页面路径（`/` 开头；非末项渲染为链接） | string | — |

## Breadcrumb-item.slots

| 插槽 | 说明 |
| --- | --- |
| default | 项内容 |

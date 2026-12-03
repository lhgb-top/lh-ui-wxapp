# Pagination 分页

当数据量过多时，使用分页分解数据。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## 完整功能

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

条数切换由内置 `picker`（selector 模式）承载；跳页输入「编辑草稿 + confirm/blur 一次性提交」。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| total | 总条数 | number | `0` |
| page-size | 每页条数 | number | `10` |
| current | 当前页（受控，`bind:update:current` 回传） | number | `1` |
| page-sizes | 可选每页条数 | number[] | `[10, 20, 30, 40]` |
| show-total | 展示总条数 | boolean | `false` |
| show-size-changer | 展示条数切换 | boolean | `false` |
| show-jumper | 展示跳页输入 | boolean | `false` |
| simple | 简洁模式 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:current | 当前页变化 | `{ value }` |
| change | 当前页变化 | `{ current, pageSize }` |
| update:page-size | 每页条数变化 | `{ value }` |
| size-change | 每页条数变化 | `{ pageSize }` |

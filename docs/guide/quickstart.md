# 快速上手

## 一个最小页面

`pages/index/index.json`：

```json
{
 "navigationBarTitleText": "首联",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`：

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">点我</lh-button>
</view>
```

`pages/index/index.ts`：

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## 命令式服务（message / loading）

小程序没有动态挂载节点的能力，命令式服务采用**挂载点组件模式**：在页面 wxml 放置
host 组件即可（少放不会导致报错，只会触发开发期 `console.warn`）：

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('保存成功')
  },
  onSubmit() {
    showLhLoading({ text: '提交中' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / 事件命名对齐

所有组件的 props 与事件命名与 vue3 / react / uniapp 端逐一对齐（契约真源是
`@lh-ui/share` 的 `src/core/<组件>/types.ts`），跨端迁移只需改模板语法。命名约定：

- 属性一律 **kebab-case**（`label-position`、`show-word-limit`），与小程序模板惯例一致
- 事件一律 **bind:&lt;name&gt;**（`bind:click`、`bind:change`、`bind:close`）
- 布尔属性遵循小程序写法（`disabled`、`plain` 直接写出即为 true）

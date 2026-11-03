# Loading 加载遮罩

命令式服务，全屏遮罩 + 旋转图标，与 message 同为**挂载点组件模式**。

## 引入挂载点

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/wxapp/dist/loading/lh-loading-host"
 }
}
```

## 服务调用

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

showLhLoading({ text: '加载中' })
setTimeout(() => closeLhLoading(), 1500)

// 不带文案
showLhLoading()
closeLhLoading()
```

## Options

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 提示文案 | string | — |
| background | 遮罩背景色（CSS color） | string | 主题遮罩色 |
| spinner | 展示旋转图标 | boolean | `true` |

## 行为说明

- 单例遮罩：多次 `showLhLoading` 只更新文案 / 背景，不会叠层
- 遮罩 `catchtouchmove` 拦截滚动穿透（lockScroll 语义）
- 未挂载 host 时服务不报错，只打开发期 `console.warn`

# ConfigProvider 全局配置

小程序没有 provide/inject，全局配置走 **JS 模块单例 + 事件发射**（与 share 的
LhLocale 纯事件发射器形态同源）。

## JS 配置（推荐）

`app.ts`：

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // 全局尺寸兜底
      zIndex: 2000,        // 弹层层级基准
      locale: 'zh-CN',     // 语言
      theme: 'cerblue',    // 主题预设名
    })
  },
})
```

任意位置读取或订阅变化：

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('配置变化', next)
})
```

## 视图包装（暗色模式）

暗色令牌以 `.dark` 类级联生效。套一层包装组件即可切换整个子树的明暗：

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| 方法 / 属性 | 说明 |
| --- | --- |
| `setLhConfig(patch)` | 合并更新配置并通知监听者 |
| `getLhConfig()` | 读取当前配置（只读视图） |
| `onLhConfigChange(fn)` | 订阅变化，返回取消订阅函数 |

## ConfigProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| mode | 主题模式（light / dark） | string | `light` |

# Message 消息提示

命令式服务。小程序无动态挂载节点，采用**挂载点组件模式**（同 uniapp D-3 决策）：
页面放一个 `<lh-message-host />`，服务调用把消息推入队列渲染。

## 引入挂载点

```xml
<!-- 页面 wxml，放一个即可 -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/wxapp/dist/message/lh-message-host"
 }
}
```

## 服务调用

```ts
import { openLhMessage } from '@lh-ui/wxapp'

// 完整选项
const close = openLhMessage({ type: 'success', content: '保存成功', duration: 3000 })

// 快捷方法
openLhMessage.success('保存成功')
openLhMessage.warning('请注意')
openLhMessage.error('操作失败')
openLhMessage.info('提示内容')
openLhMessage.danger('危险操作')
openLhMessage.loading('加载中')  // 默认不自动关闭
```

## 常驻消息（手动关闭）

```ts
openLhMessage({ type: 'info', content: '点 x 关闭', showClose: true, duration: 0 })
```

## Options

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 语义类型（success / warning / error / info / danger / loading） | string | `info` |
| content | 文案 | string | — |
| duration | 自动关闭毫秒数，`0` 不自动关闭 | number | `3000`（loading 为 `0`） |
| showClose | 展示关闭按钮 | boolean | `false` |
| offset | 距顶偏移 px | number | `20` |
| onClose | 关闭回调 | () => void | — |

## 行为说明

- 队列上限 5 条（share `LH_MESSAGE_MAX_DEFAULT`），超限保留最新并触发被裁剪项的 `onClose`
- 未挂载 host 时服务不报错，只打开发期 `console.warn`（提示放 host）
- 自动关闭计时由 host 组件托管（页面销毁随组件回收）

# Notification 通知

全局展示通知提醒，悬浮在页面四角。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">保存成功</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

页面放一个挂载点组件，即可使用命令式服务：

```xml
<!-- 页面 wxml 放一个即可 -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: '系统通知',
  content: '这是一条通知消息',
  type: 'info',
})
// 提前关闭
handle.close()
```

## 语义快捷方法

```ts
openLhNotification.success('保存成功')
openLhNotification.info('信息标题')
openLhNotification.warning('存储空间即将用尽')
openLhNotification.danger('同步失败')
// error 需直传 type（同 uniapp 口径）
openLhNotification({ title: '错误', type: 'error' })
```

## 位置与常驻

```ts
openLhNotification({ title: '左下角', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

四角位置：`top-right`（默认）/ `top-left` / `bottom-right` / `bottom-left`；
`duration: 0` 不自动关闭，只能手动关。

## 全局配置

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（必填） | string | — |
| content | 内容 | string | — |
| type | 语义类型 | string | `info` |
| duration | 自动关闭时长（0 = 不自动关闭） | number | 全局配置（默认 `4500`） |
| position | 位置 | string | `top-right` |
| show-close | 显示关闭按钮 | boolean | `true` |
| onClick | 点击回调（点击卡片只触发回调，不关闭） | function | — |
| onClose | 关闭回调 | function | — |

::: tip 端内机制
对齐仓内 message / loading 命令式服务：模块级 store + listener-set
发布订阅；自动关闭定时器在 host 实例上，detached 时统一清理（避免切页后
setData 与回调滞留）。未挂载 host 时服务调用给开发期告警。
:::

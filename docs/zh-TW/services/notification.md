# Notification 通知

全局展示通知提醒，懸浮在頁面四角。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">儲存成功</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

頁面放一個掛載點元件，即可使用命令式服務：

```xml
<!-- 頁面 wxml 放一個即可 -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: '系統通知',
  content: '這是一條通知訊息',
  type: 'info',
})
// 提前關閉
handle.close()
```

## 語意快捷方法

```ts
openLhNotification.success('儲存成功')
openLhNotification.info('資訊標題')
openLhNotification.warning('儲存空間即將用盡')
openLhNotification.danger('同步失敗')
// error 需直傳 type（同 uniapp 口徑）
openLhNotification({ title: '錯誤', type: 'error' })
```

## 位置與常駐

```ts
openLhNotification({ title: '左下角', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

四角位置：`top-right`（預設）/ `top-left` / `bottom-right` / `bottom-left`；
`duration: 0` 不自動關閉，只能手動關。

## 全域配置

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（必填） | string | — |
| content | 內容 | string | — |
| type | 語意型別 | string | `info` |
| duration | 自動關閉時長（0 = 不自動關閉） | number | 全域配置（預設 `4500`） |
| position | 位置 | string | `top-right` |
| show-close | 顯示關閉按鈕 | boolean | `true` |
| onClick | 點擊回呼（點擊卡片只觸發回呼，不關閉） | function | — |
| onClose | 關閉回呼 | function | — |

::: tip 端內機制
對齊倉內 message / loading 命令式服務：模組級 store + listener-set
發佈訂閱；自動關閉定時器在 host 實例上，detached 時統一清理（避免切頁後
setData 與回呼滯留）。未掛載 host 時服務呼叫給開發期告警。
:::

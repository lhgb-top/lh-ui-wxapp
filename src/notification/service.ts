/**
 * notification 命令式服务 —— openLhNotification 与语义快捷方法
 *
 * 【契约】与 plus / uniapp 的服务出口对齐：
 *   const close = openLhNotification({ type: 'success', title: '保存成功' })
 *   openLhNotification.success('保存成功') 等快捷形态
 * 返回 close 句柄；duration 到期由 host 组件定时器调 closeLhNotification
 * （duration 0 = 不自动关闭，只能手动关）。error 不单独暴露快捷方法
 * （需 type: 'error' 直传，同 uniapp 口径）。
 */
import {
  closeLhNotification,
  openLhNotificationRecord,
} from './store'
import type { LhNotificationHandle, LhNotificationOptions } from './store'

function open(options: LhNotificationOptions): LhNotificationHandle {
  const id = openLhNotificationRecord(options)
  return { close: () => closeLhNotification(id) }
}

export const openLhNotification = Object.assign(open, {
  success: (title: string, options?: Omit<LhNotificationOptions, 'type' | 'title'>) =>
    open({ ...options, type: 'success', title }),
  info: (title: string, options?: Omit<LhNotificationOptions, 'type' | 'title'>) =>
    open({ ...options, type: 'info', title }),
  warning: (title: string, options?: Omit<LhNotificationOptions, 'type' | 'title'>) =>
    open({ ...options, type: 'warning', title }),
  danger: (title: string, options?: Omit<LhNotificationOptions, 'type' | 'title'>) =>
    open({ ...options, type: 'danger', title }),
})

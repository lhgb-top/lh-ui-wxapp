/**
 * notification 命令式服务 —— 队列 store（模块级单例）
 *
 * 【模式】对齐仓内 message / loading 命令式服务：小程序无 createApp /
 * 动态挂载节点，页面放 <lh-notification-host />，服务调用把记录推入本
 * store，host 组件订阅渲染；未挂载时开发期告警。
 *
 * 【与 uniapp 的差异】uniapp 用 Vue reactive 让 host 自动订阅；本端无
 * Vue，用 listener-set 发布订阅（同 message store 先例）。定时不放
 * store、放 host 实例（同 message，detached 时统一清理）。
 *
 * share 的 LhNotificationRecord 记录形态与 position 分组 / 类名 / 图标 /
 * 无障碍映射真源在 core/notification/logic。本 store 负责 id 生成、
 * duration 计时托管（host）、close 回调。
 */
import type { LhNotificationRecord } from '@lh-ui/share/lib/core/notification/types'
import type { LhNotificationPosition } from '@lh-ui/share/lib/core/notification/types'

/** host 组件订阅回调 */
type LhNotificationListener = (records: LhNotificationRecord[]) => void

/** 全局配置 */
export interface LhNotificationConfig {
  /** 默认自动关闭时长（0 = 不自动关闭） */
  duration: number
  /** 距顶 / 距底偏移 px */
  offset: number
}

/** 服务选项 */
export interface LhNotificationOptions {
  /** 标题（必填） */
  title: string
  /** 内容 */
  content?: string
  /** 语义类型 */
  type?: LhNotificationRecord['type']
  /** 自动关闭时长（覆盖全局配置；0 = 不自动关闭） */
  duration?: number
  /** 位置 */
  position?: LhNotificationPosition
  /** 显示关闭按钮 */
  showClose?: boolean
  /** 点击回调（点击卡片只触发回调，不关闭） */
  onClick?: () => void
  /** 关闭回调 */
  onClose?: () => void
}

/** 服务句柄 */
export interface LhNotificationHandle {
  close: () => void
}

let seq = 0
let records: LhNotificationRecord[] = []
const listeners = new Set<LhNotificationListener>()
let hostAttached = false

/** 全局配置（duration 默认与 share 常量一致） */
export const lhNotificationConfig: LhNotificationConfig = {
  duration: 4500,
  offset: 20,
}

/** 更新全局配置 */
export function setLhNotificationConfig(config: Partial<LhNotificationConfig>): void {
  if (config.duration !== undefined) lhNotificationConfig.duration = config.duration
  if (config.offset !== undefined) lhNotificationConfig.offset = config.offset
}

/** 订阅队列变化（host attached 时调用），返回取消订阅 */
export function subscribeLhNotification(listener: LhNotificationListener): () => void {
  listeners.add(listener)
  hostAttached = true
  listener(records)
  return () => {
    listeners.delete(listener)
  }
}

/** 标记 host 已卸载 */
export function notifyLhNotificationHostDetached(): void {
  hostAttached = false
}

function notify() {
  for (const listener of listeners) listener(records)
}

/** 打开一条通知（服务层调用），返回 id */
export function openLhNotificationRecord(options: LhNotificationOptions): number {
  if (!hostAttached && typeof console !== 'undefined') {
    console.warn(
      '[lh-ui] notification 服务未挂载：页面未放置 <lh-notification-host />，通知不会显示。' +
        '请在页面 wxml 放置 <lh-notification-host />（开发期告警）',
    )
  }
  const record: LhNotificationRecord = {
    id: (seq += 1),
    type: options.type ?? 'info',
    title: options.title,
    content: options.content ?? '',
    duration: options.duration ?? lhNotificationConfig.duration,
    position: options.position ?? 'top-right',
    showClose: options.showClose ?? true,
    onClick: options.onClick,
    onClose: options.onClose,
  }
  records = [...records, record]
  notify()
  return record.id
}

/** 按 id 关闭一条 */
export function closeLhNotification(id: number): void {
  const target = records.find((record) => record.id === id)
  records = records.filter((record) => record.id !== id)
  notify()
  target?.onClose?.()
}

/** 关闭全部（host detached 时调用，避免记录与回调滞留） */
export function closeAllLhNotifications(): void {
  const previous = records
  records = []
  notify()
  for (const record of previous) record.onClose?.()
}

/** 读取当前队列快照（测试用） */
export function getLhNotificationRecords(): LhNotificationRecord[] {
  return records
}

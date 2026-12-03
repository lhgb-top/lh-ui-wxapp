/**
 * notification 命令式服务出口（与 plus / uniapp 的服务命名对齐）
 */
export { openLhNotification } from './service'
export type { LhNotificationHandle, LhNotificationOptions } from './store'
export {
  closeAllLhNotifications,
  closeLhNotification,
  getLhNotificationRecords,
  lhNotificationConfig,
  setLhNotificationConfig,
  subscribeLhNotification,
  notifyLhNotificationHostDetached,
} from './store'

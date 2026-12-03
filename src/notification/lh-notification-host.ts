/**
 * lh-notification-host —— notification 命令式服务的挂载点组件
 *
 * 【模式】对齐 lh-message-host：页面 wxml 放 <lh-notification-host />
 * 即可使用 openLhNotification 服务。四角分组渲染（share
 * groupNotificationsByPosition），自动关闭定时器在 host 实例上
 * （detached 时统一清理，避免切页后 setData 与回调滞留）。
 * 点击卡片只触发 record.onClick（不关闭）；关闭走关闭按钮 / 自动计时。
 */
import type { WxComponentOptions, WxComponentInstance } from '../types/wx'
import {
  getNotificationClassNames,
  getNotificationIconName,
} from '@lh-ui/share/lib/core/notification/logic'
import {
  groupNotificationsByPosition,
  isTopPosition,
} from '@lh-ui/share/lib/core/notification/logic'
import type { LhNotificationRecord } from '@lh-ui/share/lib/core/notification/types'
import type { LhNotificationPosition } from '@lh-ui/share/lib/core/notification/types'
import {
  closeLhNotification,
  closeAllLhNotifications,
  notifyLhNotificationHostDetached,
  subscribeLhNotification,
} from './store'
import { lhNotificationConfig } from './store'

interface LhNotificationHostInstance extends WxComponentInstance {
  renderRecords(records: LhNotificationRecord[]): void
  unsubscribe?: () => void
  timers: Map<number, ReturnType<typeof setTimeout>>
}

/** 容器定位 style（贴顶 margin-top / 贴底 margin-bottom = 全局 offset） */
function getContainerStyle(position: LhNotificationPosition): string {
  const offset = `${lhNotificationConfig.offset}px`
  return isTopPosition(position) ? `margin-top: ${offset};` : `margin-bottom: ${offset};`
}

export function createLhNotificationHostOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    data: {
      // 按位置分组的视图：四角容器各配 items
      groups: [] as Array<{
        position: LhNotificationPosition
        containerStyle: string
        items: Array<{
          record: LhNotificationRecord
          classes: string[]
          iconName: string
        }>
      }>,
    },

    lifetimes: {
      attached(this: LhNotificationHostInstance) {
        this.timers = new Map()
        this.unsubscribe = subscribeLhNotification((records) => this.renderRecords(records))
      },
      detached(this: LhNotificationHostInstance) {
        for (const timer of this.timers.values()) clearTimeout(timer)
        this.timers.clear()
        this.unsubscribe?.()
        notifyLhNotificationHostDetached()
        // 避免记录与定时器滞留模块级单例、切页后仍渲染
        closeAllLhNotifications()
      },
    },

    methods: {
      renderRecords(this: LhNotificationHostInstance, records: LhNotificationRecord[]) {
        const grouped = groupNotificationsByPosition(records)
        const groups = Object.keys(grouped)
          .filter((position) => grouped[position as LhNotificationPosition].length > 0)
          .map((position) => {
            const pos = position as LhNotificationPosition
            return {
              position: pos,
              containerStyle: getContainerStyle(pos),
              items: grouped[pos].map((record) => ({
                record,
                classes: getNotificationClassNames({
                  type: record.type,
                  showClose: record.showClose,
                  clickable: Boolean(record.onClick),
                }),
                iconName: getNotificationIconName(record.type),
              })),
            }
          })
        this.setData({ groups })

        // 自动关闭定时器（duration 0 = 不自动关闭）
        for (const record of records) {
          if (record.duration > 0 && !this.timers.has(record.id)) {
            this.timers.set(
              record.id,
              setTimeout(() => {
                this.timers.delete(record.id)
                closeLhNotification(record.id)
              }, record.duration),
            )
          }
        }
      },
      onItemClick(
        this: LhNotificationHostInstance,
        event: { currentTarget?: { dataset?: { id?: string } } },
      ) {
        const id = Number(event.currentTarget?.dataset?.id)
        if (Number.isNaN(id)) return
        // 点击卡片只触发 onClick（不关闭，同 uniapp 口径）
        const groups = this.data.groups as Array<{
          items: Array<{ record: LhNotificationRecord }>
        }>
        for (const group of groups) {
          const item = group.items.find((i) => i.record.id === id)
          item?.record.onClick?.()
          if (item) return
        }
      },
      onCloseItem(
        this: LhNotificationHostInstance,
        event: { currentTarget?: { dataset?: { id?: string } } },
      ) {
        const id = Number(event.currentTarget?.dataset?.id)
        if (!Number.isNaN(id)) closeLhNotification(id)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNotificationHostOptions())
}

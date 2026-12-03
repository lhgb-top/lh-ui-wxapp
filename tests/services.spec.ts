/**
 * message / loading 命令式服务的 store 行为单测（挂载点模式）
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearLhMessage,
  getLhMessageRecords,
  notifyLhMessageHostDetached,
  pushLhMessage,
  removeLhMessage,
  subscribeLhMessage,
} from '../src/message/store'
import {
  closeLhLoading,
  getLhLoadingState,
  notifyLhLoadingHostDetached,
  showLhLoading,
  subscribeLhLoading,
} from '../src/loading/store'
import {
  closeAllLhNotifications,
  closeLhNotification,
  getLhNotificationRecords,
  notifyLhNotificationHostDetached,
  openLhNotification,
  setLhNotificationConfig,
  subscribeLhNotification,
} from '../src/notification'
import { openLhMessage } from '../src/message/service'

describe('message store（挂载点模式）', () => {
  beforeEach(() => {
    clearLhMessage()
    notifyLhMessageHostDetached()
  })

  it('push 后订阅者收到记录，loading 语义默认不自动关闭', () => {
    const seen: unknown[] = []
    const unsubscribe = subscribeLhMessage((records) => seen.push([...records]))
    const handle = openLhMessage({ type: 'loading', content: '加载中' })
    expect(getLhMessageRecords().length).toBe(1)
    expect(getLhMessageRecords()[0].duration).toBe(0)
    expect(seen.length).toBeGreaterThanOrEqual(1)
    handle.close()
    expect(getLhMessageRecords().length).toBe(0)
    unsubscribe()
  })

  it('loading 以外语义默认 3000ms（share resolveMessageDuration 真源）', () => {
    subscribeLhMessage(() => {})
    pushLhMessage({ type: 'success', content: '成功' })
    expect(getLhMessageRecords()[0].duration).toBe(3000)
  })

  it('队列超限裁剪（max 5）并触发被移除项的 onClose', () => {
    subscribeLhMessage(() => {})
    const onClose = vi.fn()
    for (let i = 0; i < 6; i += 1) {
      pushLhMessage({ type: 'info', content: `m${i}`, onClose: i === 0 ? onClose : undefined })
    }
    expect(getLhMessageRecords().length).toBe(5)
    expect(getLhMessageRecords()[0].content).toBe('m1')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('remove 触发 onClose；clear 全部触发', () => {
    subscribeLhMessage(() => {})
    const onClose1 = vi.fn()
    const onClose2 = vi.fn()
    const r1 = pushLhMessage({ type: 'info', content: 'a', onClose: onClose1 })
    const r2 = pushLhMessage({ type: 'info', content: 'b', onClose: onClose2 })
    removeLhMessage(r1.id)
    expect(onClose1).toHaveBeenCalledTimes(1)
    expect(onClose2).not.toHaveBeenCalled()
    expect(getLhMessageRecords().map((r) => r.id)).toEqual([r2.id])
    clearLhMessage()
    expect(onClose2).toHaveBeenCalledTimes(1)
    expect(getLhMessageRecords().length).toBe(0)
  })

  it('未挂载 host 时服务调用只给开发期告警（不抛错）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    pushLhMessage({ type: 'info', content: 'x' })
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
    clearLhMessage()
  })
})

describe('loading store（挂载点模式）', () => {
  beforeEach(() => {
    closeLhLoading()
    notifyLhLoadingHostDetached()
  })

  it('show / close 驱动订阅状态', () => {
    const states: unknown[] = []
    const unsubscribe = subscribeLhLoading((state) => states.push({ ...state }))
    showLhLoading({ text: '加载中' })
    expect(getLhLoadingState().visible).toBe(true)
    expect(getLhLoadingState().text).toBe('加载中')
    closeLhLoading()
    expect(getLhLoadingState().visible).toBe(false)
    expect(states.length).toBeGreaterThanOrEqual(2)
    unsubscribe()
  })

  it('未挂载 host 时服务调用只告警不抛错', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    showLhLoading()
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
    closeLhLoading()
  })
})

/**
 * notification 服务 store 行为单测（M-w8，挂载点模式，对齐 message 范式）
 */
describe('notification store（挂载点模式）', () => {
  beforeEach(() => {
    closeAllLhNotifications()
    notifyLhNotificationHostDetached()
  })

  it('open 后订阅者收到记录，默认时长走全局配置（4500）', () => {
    const seen: unknown[][] = []
    const unsubscribe = subscribeLhNotification((records) => seen.push([...records]))
    const handle = openLhNotification({ title: '保存成功' })
    expect(getLhNotificationRecords().length).toBe(1)
    expect(getLhNotificationRecords()[0].duration).toBe(4500)
    expect(getLhNotificationRecords()[0].position).toBe('top-right')
    expect(seen.length).toBeGreaterThanOrEqual(1)
    handle.close()
    expect(getLhNotificationRecords().length).toBe(0)
    unsubscribe()
  })

  it('快捷方法 success/info/warning/danger 注入语义类型', () => {
    subscribeLhNotification(() => {})
    openLhNotification.success('成功标题')
    openLhNotification.info('信息标题')
    openLhNotification.warning('警告标题')
    openLhNotification.danger('危险标题')
    const types = getLhNotificationRecords().map((r) => r.type)
    expect(types).toEqual(['success', 'info', 'warning', 'danger'])
  })

  it('close 触发 onClose；closeAll 全部触发', () => {
    subscribeLhNotification(() => {})
    const onClose1 = vi.fn()
    const onClose2 = vi.fn()
    openLhNotification({ title: 'A', onClose: onClose1 })
    openLhNotification({ title: 'B', onClose: onClose2 })
    const id = getLhNotificationRecords()[0].id
    closeLhNotification(id)
    expect(onClose1).toHaveBeenCalledTimes(1)
    expect(getLhNotificationRecords().length).toBe(1)
    closeAllLhNotifications()
    expect(onClose2).toHaveBeenCalledTimes(1)
    expect(getLhNotificationRecords().length).toBe(0)
  })

  it('duration 0 = 不自动关闭（仅手动关）', () => {
    subscribeLhNotification(() => {})
    openLhNotification({ title: '常驻', duration: 0 })
    expect(getLhNotificationRecords()[0].duration).toBe(0)
  })

  it('全局配置 setLhNotificationConfig 生效', () => {
    setLhNotificationConfig({ duration: 1000, offset: 40 })
    subscribeLhNotification(() => {})
    openLhNotification({ title: '配置' })
    expect(getLhNotificationRecords()[0].duration).toBe(1000)
    setLhNotificationConfig({ duration: 4500, offset: 20 })
  })

  it('未挂载 host 时服务调用只告警不抛错', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    openLhNotification({ title: '未挂载' })
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
    closeAllLhNotifications()
  })
})

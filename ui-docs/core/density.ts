/**
 * ui-docs 核心模块 · 密度（适老）状态机（自包含，零 npm 依赖）
 *
 * 与宿主 utils/density.ts 同 API 表面（lhDensityInit / lhGetDensity /
 * lhSetDensity / lhDensityState / lhDensitySubscribe / lhDensityBind /
 * lhDensityUnbind），组件与文档页 import 路径改指本模块即可零改写。
 *
 * 设计令牌来自 styles/lh-density.js（lh-feng-mo-design 生成产物，禁手改）：
 *   - CSS 变量（lh-tokens.wxss 的 .lh-density-* 类）管字号/间距/对比度缩放
 *   - 本模块管结构性决策：布局精简、装饰动效、最小触控目标
 * 壳子（如风默 app.ts）可通过 setLhUiDensity() 注入宿主密度联动。
 */

import { LH_DENSITY_KEYS, LH_DENSITY_PRESETS } from '../styles/lh-density'
import { LH_UI_STORAGE_KEYS } from './storage-keys'

export type LhDensityKey = (typeof LH_DENSITY_KEYS)[number]

export interface LhDensityState {
  key: LhDensityKey
  /** 根容器密度类名（standard 为空串） */
  classKey: string
  elderly: boolean
  simplifyLayout: boolean
  decorativeAnimation: boolean
  scale: number
  minTouchTarget: number
  /** 生成令牌中的一级页签元数据（模块文档页不消费，保留字段） */
  primaryTabs: string[]
}

let current: LhDensityKey = 'standard'
let reduceMotionPreferred = false
let initDone = false
const listeners = new Set<(state: LhDensityState) => void>()

function read(key: string): string | null {
  try {
    return wx.getStorageSync(key) || null
  } catch {
    return null
  }
}

function write(key: string, value: string): void {
  try {
    wx.setStorageSync(key, value)
  } catch {
    /* ignore */
  }
}

function snapshot(): LhDensityState {
  const preset = LH_DENSITY_PRESETS[current]
  return {
    key: current,
    classKey: preset.styleClass,
    elderly: current === 'elderly',
    simplifyLayout: preset.simplifyLayout,
    // 适老档令牌本就关闭装饰动画；用户开「减少动效」时全局再关一道
    decorativeAnimation: preset.decorativeAnimation && !reduceMotionPreferred,
    scale: preset.scale,
    minTouchTarget: preset.minTouchTarget,
    primaryTabs: preset.primaryTabs,
  }
}

/** 启动时调用：恢复上次的显示模式与减少动效偏好（惰性自初始化） */
export function lhDensityInit(): void {
  if (initDone) return
  initDone = true
  const saved = read(LH_UI_STORAGE_KEYS.density)
  if (saved === 'standard' || saved === 'large' || saved === 'elderly') {
    current = saved
  }
  const rm = read(LH_UI_STORAGE_KEYS.reduceMotion)
  reduceMotionPreferred = rm === '1' || (rm === null && current === 'elderly')
}

export function lhGetDensity(): LhDensityKey {
  if (!initDone) lhDensityInit()
  return current
}

/**
 * 从存储重新同步（壳桥接用）：壳子切换密度后把值写进模块存储键，
 * 文档库首页 onShow 调本函数回到文档库即取最新值。
 */
export function lhDensityResync(): void {
  if (!initDone) return
  const saved = read(LH_UI_STORAGE_KEYS.density)
  if (saved !== 'standard' && saved !== 'large' && saved !== 'elderly') return
  if (saved === current) return
  current = saved
  const state = snapshot()
  listeners.forEach((fn) => fn(state))
}

export function lhSetDensity(key: LhDensityKey): void {
  if (!LH_DENSITY_KEYS.includes(key)) return
  current = key
  write(LH_UI_STORAGE_KEYS.density, key)
  const state = snapshot()
  listeners.forEach((fn) => fn(state))
}

export function lhSetReduceMotion(enabled: boolean): void {
  if (!initDone) lhDensityInit()
  reduceMotionPreferred = enabled
  write(LH_UI_STORAGE_KEYS.reduceMotion, enabled ? '1' : '0')
  const state = snapshot()
  listeners.forEach((fn) => fn(state))
}

export function lhGetReduceMotion(): boolean {
  if (!initDone) lhDensityInit()
  return reduceMotionPreferred
}

export function lhDensityState(): LhDensityState {
  if (!initDone) lhDensityInit()
  return snapshot()
}

/** 订阅密度变更（需按密度重建结构的场景用裸订阅） */
export function lhDensitySubscribe(fn: (state: LhDensityState) => void): () => void {
  if (!initDone) lhDensityInit()
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const UNSUB_KEY = '_lhDensityUnsub'

interface LhBindable {
  setData: (data: Record<string, unknown>) => void
  [UNSUB_KEY]?: ((state: LhDensityState) => void) | null
}

/**
 * 把密度状态注入页面 data（lhClass / elderly / simplifyLayout / decorativeAnimation），
 * 并订阅变更。根容器类名拼成 <view class="{{lhClass}}"> 即让令牌生效：
 *   lh-root + 密度档类 + （装饰动效关闭时）lh-no-motion 闸门类
 */
export function lhDensityBind(page: LhBindable): LhDensityState {
  if (!initDone) lhDensityInit()
  const apply = (state: LhDensityState): void => {
    page.setData({
      lhClass: ['lh-root', state.classKey, state.decorativeAnimation ? '' : 'lh-no-motion']
        .filter(Boolean)
        .join(' '),
      elderly: state.elderly,
      simplifyLayout: state.simplifyLayout,
      decorativeAnimation: state.decorativeAnimation,
    })
  }
  apply(snapshot())
  page[UNSUB_KEY] = (state: LhDensityState) => apply(state)
  listeners.add(page[UNSUB_KEY] as (state: LhDensityState) => void)
  return snapshot()
}

/** onUnload 里调用 */
export function lhDensityUnbind(page: LhBindable): void {
  const fn = page[UNSUB_KEY]
  if (fn) {
    listeners.delete(fn as (state: LhDensityState) => void)
    page[UNSUB_KEY] = null
  }
}

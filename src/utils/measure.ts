/**
 * 节点度量（小程序 createSelectorQuery 封装）
 *
 * 弹层定位（dropdown / popover / popconfirm / tooltip / select 等）需要
 * 触发器与弹层的真实几何信息；小程序没有 DOM，统一走 SelectorQuery。
 *
 * 【生命周期红线】节点度量必须在组件 `ready` 之后调用（attached 阶段
 * 节点尚未完成布局，量到 null）——uniapp 端已踩过此坑，本端沿用其口径。
 *
 * 【作用域】组件作用域（this.createSelectorQuery）量组件模板内节点；
 * root-portal 内的逻辑 DOM 理论上仍属本组件，但保险起见提供页面级
 * 兜底（wx.createSelectorQuery）。度量失败返回 null，由调用方决定降级，
 * 不抛错（弹层不可度量时保持隐藏，不静默吞掉错误——控制台告警）。
 */
import type { WxComponentInstance } from '../types/wx'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'

/** 度量结果归一为 LhDOMRectLike（补齐 right / bottom） */
export function normalizeRect(rect: WxRect | null | undefined): LhDOMRectLike | null {
  if (!rect || rect.width == null || rect.height == null || rect.top == null || rect.left == null) {
    return null
  }
  const width = rect.width
  const height = rect.height
  const top = rect.top
  const left = rect.left
  return {
    top,
    left,
    width,
    height,
    right: rect.right ?? left + width,
    bottom: rect.bottom ?? top + height,
  }
}

/** 是否在小程序运行时（vitest / node 环境无 wx 全局） */
export function hasWxRuntime(): boolean {
  return typeof wx !== 'undefined' && typeof wx.createSelectorQuery === 'function'
}

/**
 * 度量组件作用域内的节点。selector 形如 `#id` / `.class`。
 * 失败（非小程序环境 / 节点未渲染）返回 null。
 */
export function measureRect(
  instance: WxComponentInstance,
  selector: string,
): Promise<LhDOMRectLike | null> {
  return new Promise((resolve) => {
    if (!hasWxRuntime()) {
      resolve(null)
      return
    }
    try {
      const query = instance.createSelectorQuery() as WxSelectorQuery
      query
        .select(selector)
        .boundingClientRect((rect) => {
          resolve(normalizeRect(rect as WxRect | null))
        })
        .exec()
    } catch (error) {
      console.error('[lh-ui] measureRect 失败：', selector, error)
      resolve(null)
    }
  })
}

/**
 * 页面级度量兜底：root-portal 内节点或跨组件节点量不到时使用。
 * selector 需为页面范围内唯一（id）。
 */
export function measurePageRect(selector: string): Promise<LhDOMRectLike | null> {
  return new Promise((resolve) => {
    if (!hasWxRuntime()) {
      resolve(null)
      return
    }
    try {
      const query = wx.createSelectorQuery()
      query
        .select(selector)
        .boundingClientRect((rect) => {
          resolve(normalizeRect(rect as WxRect | null))
        })
        .exec()
    } catch (error) {
      console.error('[lh-ui] measurePageRect 失败：', selector, error)
      resolve(null)
    }
  })
}

/**
 * 先组件作用域、后页面级兜底的双重度量（弹层定位的标准取法）。
 */
export async function measureRectWithFallback(
  instance: WxComponentInstance,
  selector: string,
): Promise<LhDOMRectLike | null> {
  const scoped = await measureRect(instance, selector)
  if (scoped) return scoped
  return measurePageRect(selector)
}

/** 视口尺寸（新基础库 getWindowInfo，旧基础库 getSystemInfoSync 兜底） */
export function getWindowViewport(): LhDOMRectLike {
  if (typeof wx !== 'undefined') {
    try {
      if (typeof wx.getWindowInfo === 'function') {
        const info = wx.getWindowInfo()
        return {
          top: 0,
          left: 0,
          width: info.windowWidth,
          height: info.windowHeight,
          right: info.windowWidth,
          bottom: info.windowHeight,
        }
      }
      const info = wx.getSystemInfoSync()
      return {
        top: 0,
        left: 0,
        width: info.windowWidth,
        height: info.windowHeight,
        right: info.windowWidth,
        bottom: info.windowHeight,
      }
    } catch {
      // 度量失败走假视口（保持组件可用，定位精度下降）
    }
  }
  return { top: 0, left: 0, width: 375, height: 667, right: 375, bottom: 667 }
}

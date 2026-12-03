/**
 * lh-root-portal 弹层承载组件逻辑胶水
 *
 * 【契约对齐 lh-ui-uniapp 的 lh-root-portal】：把弹层内容脱离页面节点树，
 * 解决小程序组件树内 fixed 层级被父级 overflow/z-index 截断的问题。
 * wxapp 端无 H5 teleport 分支，两种形态：
 *   - 原生 `<root-portal>`（基础库 ≥ 2.25.2）
 *   - 低版本兜底页内 fixed view（不脱离页面树，层级靠 z-index）
 *
 * 容器固定 `pointer-events: none`，让点击穿透到页面；各弹层组件在自身
 * 节点上恢复 `pointer-events: auto`（在 share 样式或组件模板上）。
 *
 * 【样式】share 无 root-portal 样式源（uniapp 的容器样式也在 SFC 内联），
 * 本组件 wxss 由 build-styles.mjs 的 COMPONENT_WXSS_PATCHES 注入
 * （AGENTS.md 红线 2 已登记例外）。
 */
import { styleToString } from '../../utils/props'

/** root-portal 支持的最低基础库版本 */
export const LH_ROOT_PORTAL_MIN_VERSION = '2.25.2'

/** 基础库版本比较（语义化数字段比较，缺段补 0） */
export function compareVersion(a: string, b: string): number {
  const pa = a.split('.').map((n) => Number(n) || 0)
  const pb = b.split('.').map((n) => Number(n) || 0)
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i += 1) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff !== 0) return diff > 0 ? 1 : -1
  }
  return 0
}

/** 读取当前基础库版本（getAppBaseInfo 优先，旧接口兜底） */
export function getSdkVersion(): string {
  if (typeof wx === 'undefined') return ''
  try {
    if (typeof wx.getAppBaseInfo === 'function') {
      return wx.getAppBaseInfo().SDKVersion ?? ''
    }
    return wx.getSystemInfoSync().SDKVersion ?? ''
  } catch {
    return ''
  }
}

/** 当前运行时是否支持原生 root-portal */
export function supportsRootPortal(): boolean {
  const version = getSdkVersion()
  if (!version) return false
  return compareVersion(version, LH_ROOT_PORTAL_MIN_VERSION) >= 0
}

/** 容器内联 style（fixed 全屏 + 指针穿透 + zIndex） */
export function getPortalStyle(zIndex: number): string {
  return styleToString({
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    'pointer-events': 'none',
    'z-index': String(zIndex),
  })
}

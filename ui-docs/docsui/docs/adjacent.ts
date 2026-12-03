/**
 * lh-ui · docsui：相邻组件导航（20 个组件文档页共享）
 *
 * 解决「同组组件之间来回翻要退两级」：文档区末尾给「上一个 / 下一个」直达入口。
 *
 * 顺序真源：utils/lh-ui-catalog 的 LH_UI_COMPONENTS（由 lh-ui/manifest.json 派生，
 * 与组件总览、缓冲页分区同序），因此首尾边界、跨分组（如 cell → input）自动成立，
 * 新增组件无需改本文件。
 *
 * 展示名走 i18n 的 `uiDemo.comp<Pascal>` 键现取——与页头组件名同源，
 * 故语言切换时必须重算（调用点放在各页 renderDoc() 里，它已订阅语言变更）。
 *
 * 跳转用 redirectTo 而非 navigateTo：小程序页面栈上限 10 层，连翻 10 个组件后
 * navigateTo 会静默失败；redirectTo 替换当前页、栈深不变，且系统返回键仍回到
 * 进入组件详情前的页面（组件总览 / 缓冲页）。
 */

import { lhT } from '../../core/i18n'
import { LH_UI_COMPONENTS, type LhUiComponent } from '../../core/catalog'

export interface LhDocSibling {
  /** 组件名（目录名，仅用于 key / 调试，不直接展示） */
  name: string
  /** 展示名（uiDemo.comp* 现取，随语言切换） */
  label: string
  /** 文档页绝对路由 */
  path: string
}

/** 组件名首字母大写：button → Button（i18n 键 uiDemo.compButton 的拼法） */
function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function toSibling(c: LhUiComponent | undefined): LhDocSibling | null {
  if (!c) return null
  return { name: c.name, label: lhT(`uiDemo.comp${cap(c.name)}`), path: c.path }
}

/**
 * 取某组件在清单中的前后邻居。首/尾返回 null（页面据此只渲染存在的一侧，
 * 单个入口自然占满整行）。组件名不在清单内（拼错 / 已被移除）时两侧都返回 null，
 * 页面退化为「只有返回总览」，不抛错。
 */
export function lhDocSiblings(name: string): {
  prevComp: LhDocSibling | null
  nextComp: LhDocSibling | null
} {
  const idx = LH_UI_COMPONENTS.findIndex((c) => c.name === name)
  if (idx < 0) return { prevComp: null, nextComp: null }
  return {
    prevComp: toSibling(LH_UI_COMPONENTS[idx - 1]),
    nextComp: toSibling(LH_UI_COMPONENTS[idx + 1]),
  }
}

/**
 * 相邻组件切换的点击处理。页面以 `...adjacentNav` 展开挂进 Page 对象
 * （与 codeCopy 同一套共享方式，小程序 Page 无 mixin）。
 *
 * fail 兜底 navigateTo：极少数分包加载失败/被拦截的场景下 redirectTo 会失败，
 * 此时退化成普通入栈（代价是栈深 +1，但用户能继续看）。
 */
export const adjacentNav = {
  onAdjTap(this: unknown, e: WechatMiniprogram.TouchEvent) {
    const path = (e.currentTarget.dataset as { path?: string }).path || ''
    if (!path) return
    wx.redirectTo({
      url: path,
      fail: () => {
        wx.navigateTo({ url: path })
      },
    })
  },
}

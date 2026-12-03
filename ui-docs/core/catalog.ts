/**
 * ui-docs 核心模块 · 组件目录（生成产物，禁止手工修改）
 *
 * 真源：ui-docs/manifest.json 的 components / groupOrder 清单。
 * 生成器：npm run gen:lh-ui（ui-docs/scripts/gen-lh-ui-catalog.cjs）。
 *
 * 模块内位置：core/catalog.ts —— docsui 分包页面经模块内相对路径 require。
 * 宿主主包页（pages/docs 缓冲页等）不能 require 分包 JS（跨分包同步 require
 * 禁止），宿主布局下同内容副本同步到 utils/lh-ui-catalog.ts（由
 * check:lh-ui-sync 与本文件字节级比对）。
 */

export type LhUiGroup = 'basic' | 'form' | 'feedback'

export interface LhUiComponent {
  /** 组件名（组件目录名 / 文档页目录名 / i18n 键 uiDemo.comp<PascalName> 的词干） */
  name: string
  /** 分组键（与 pages/docs 缓冲页的 ?group= 参数一致） */
  group: LhUiGroup
  /** 文档页路由（绝对路径，页面跳转直接引用） */
  path: string
}

/** 分组展示顺序（docsui 首页分组导航 / 缓冲页分区均按此顺序） */
export const LH_UI_GROUPS: LhUiGroup[] = ['basic', 'form', 'feedback']

/** 组件清单（顺序即各列表展示顺序；真源 lh-ui/manifest.json） */
export const LH_UI_COMPONENTS: LhUiComponent[] = [
  { name: 'button', group: 'basic', path: '/lh-ui/docsui/pages/button/button' },
  { name: 'icon', group: 'basic', path: '/lh-ui/docsui/pages/icon/icon' },
  { name: 'tag', group: 'basic', path: '/lh-ui/docsui/pages/tag/tag' },
  { name: 'card', group: 'basic', path: '/lh-ui/docsui/pages/card/card' },
  { name: 'divider', group: 'basic', path: '/lh-ui/docsui/pages/divider/divider' },
  { name: 'badge', group: 'basic', path: '/lh-ui/docsui/pages/badge/badge' },
  { name: 'space', group: 'basic', path: '/lh-ui/docsui/pages/space/space' },
  { name: 'avatar', group: 'basic', path: '/lh-ui/docsui/pages/avatar/avatar' },
  { name: 'image', group: 'basic', path: '/lh-ui/docsui/pages/image/image' },
  { name: 'cell', group: 'basic', path: '/lh-ui/docsui/pages/cell/cell' },
  { name: 'statistic', group: 'basic', path: '/lh-ui/docsui/pages/statistic/statistic' },
  { name: 'input', group: 'form', path: '/lh-ui/docsui/pages/input/input' },
  { name: 'checkbox', group: 'form', path: '/lh-ui/docsui/pages/checkbox/checkbox' },
  { name: 'radio', group: 'form', path: '/lh-ui/docsui/pages/radio/radio' },
  { name: 'switch', group: 'form', path: '/lh-ui/docsui/pages/switch/switch' },
  { name: 'chip', group: 'form', path: '/lh-ui/docsui/pages/chip/chip' },
  { name: 'segment', group: 'form', path: '/lh-ui/docsui/pages/segment/segment' },
  { name: 'slider', group: 'form', path: '/lh-ui/docsui/pages/slider/slider' },
  { name: 'empty', group: 'feedback', path: '/lh-ui/docsui/pages/empty/empty' },
  { name: 'skeleton', group: 'feedback', path: '/lh-ui/docsui/pages/skeleton/skeleton' },
  { name: 'dialog', group: 'feedback', path: '/lh-ui/docsui/pages/dialog/dialog' },
  { name: 'progress', group: 'feedback', path: '/lh-ui/docsui/pages/progress/progress' },
  { name: 'alert', group: 'feedback', path: '/lh-ui/docsui/pages/alert/alert' },
]

/** 分组组件数（docsui 首页组头计数 / 缓冲页分区计数；替代旧硬编码） */
export function lhUiGroupCount(group: LhUiGroup): number {
  return LH_UI_COMPONENTS.filter((c) => c.group === group).length
}

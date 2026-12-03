/**
 * lh-ui · 文档库路由表（docsui，生成产物，禁止手工修改）
 *
 * 真源：lh-ui/manifest.json 的 components 清单。
 * 生成器：npm run gen:lh-ui（scripts/gen-lh-ui-catalog.cjs）。
 *
 * 模块内页面跳转一律引用本表（禁止散落字面量）；嵌入新宿主时绝对路径
 * 前缀天然生效（宿主根即模块根的同构摆放）；外部入口统一走
 * openLhDocs()（docsui/entry.ts，对齐 Android LhDocs.launch）。
 */

export const LH_DEMO_ROUTES = {
  index: '/lh-ui/docsui/pages/index/index',
  // 基础组件
  button: '/lh-ui/docsui/pages/button/button',
  icon: '/lh-ui/docsui/pages/icon/icon',
  tag: '/lh-ui/docsui/pages/tag/tag',
  card: '/lh-ui/docsui/pages/card/card',
  divider: '/lh-ui/docsui/pages/divider/divider',
  badge: '/lh-ui/docsui/pages/badge/badge',
  space: '/lh-ui/docsui/pages/space/space',
  avatar: '/lh-ui/docsui/pages/avatar/avatar',
  image: '/lh-ui/docsui/pages/image/image',
  cell: '/lh-ui/docsui/pages/cell/cell',
  statistic: '/lh-ui/docsui/pages/statistic/statistic',
  // 表单组件
  input: '/lh-ui/docsui/pages/input/input',
  checkbox: '/lh-ui/docsui/pages/checkbox/checkbox',
  radio: '/lh-ui/docsui/pages/radio/radio',
  switch: '/lh-ui/docsui/pages/switch/switch',
  chip: '/lh-ui/docsui/pages/chip/chip',
  segment: '/lh-ui/docsui/pages/segment/segment',
  slider: '/lh-ui/docsui/pages/slider/slider',
  // 反馈组件
  empty: '/lh-ui/docsui/pages/empty/empty',
  skeleton: '/lh-ui/docsui/pages/skeleton/skeleton',
  dialog: '/lh-ui/docsui/pages/dialog/dialog',
  progress: '/lh-ui/docsui/pages/progress/progress',
  alert: '/lh-ui/docsui/pages/alert/alert',
} as const

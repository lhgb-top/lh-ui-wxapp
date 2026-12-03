/**
 * ui-docs 核心模块 · 文档库单一入口（docsui）
 *
 * 宿主工程集成步骤（对齐 Android 端 LhDocs.launch）：
 *   1. 把模块摆放到工程根（同构路径，组件互引绝对路径 /lh-ui/... 零修改命中）
 *   2. app.json 注册 docsui 分包 + app.wxss 引入 styles/lh-tokens.wxss
 *   3. 任意业务入口调用本函数，例如「UI 组件库」菜单项的点击回调：
 *        openLhDocs()
 *
 * 本文件同时再导出壳注入 API（语言/主题/密度），壳子从单一入口取用：
 *   import { openLhDocs, setLhUiLocale } from '/lh-ui/docsui/entry'
 *
 * 独立文档小程序（docsapp，gen:docsapp 生成）复用同一份文档页面集——
 * 嵌入宿主与独立打包看到的文档 UI 完全一致。
 */

import { LH_DEMO_ROUTES } from './routes'

/** 打开文档库首页（分组导航 → 各组件「示例 + 文档」页） */
export function openLhDocs(): void {
  wx.navigateTo({ url: LH_DEMO_ROUTES.index })
}

// 壳注入 API 再导出（core/inject）
export {
  setLhUiLocale,
  getLhUiLocale,
  getLhUiLocaleSetting,
  setLhUiTheme,
  getLhUiTheme,
  setLhUiDensity,
  getLhUiDensity,
} from '../core/inject'


/**
 * lh-ui · docsui 文档库首页
 *
 * 组件清单分组导航（基础 / 表单 / 反馈）。分组标签走 lhT 现取，
 * onShow 重算一次以跟随语言切换；条目跳转走 LH_DEMO_ROUTES。
 * 库说明（简介 / 快速上手 / 宿主集成）走 uiDemo.* 段，与 pages/docs
 * 缓冲页同源——模块自给，嵌入新宿主时不依赖宿主 docs.* 命名空间。
 *
 * 目录化（手风琴）：默认所有分组折叠，点组头展开（单开模式），
 * 组头显示「分组名 · 组件数」——避免 16 个条目一次性全部平铺。
 * 支持缓冲页带来的 ?group=<basic|form|feedback> 参数：只渲染该组、默认展开、
 * 导航栏标题设为分组名（值须与 pages/docs/docs.ts 的 regions 键一致）。
 */

import { lhPageBind, lhPageUnbind, lhUiResync } from '../../../core/page'
import { lhT, lhTm, lhI18nSubscribe } from '../../../core/i18n'
import { LH_UI_COMPONENTS, LH_UI_GROUPS } from '../../../core/catalog'

interface DemoEntry {
  /** 组件名（页面目录名，跳转路由键） */
  name: string
  /** 展示名（uiDemo.comp* 键现取） */
  label: string
  path: string
}

interface DemoGroup {
  key: string
  label: string
  /** 待 i18n 计数 patch 后的组头文案（分组名 · N 个组件） */
  headLabel: string
  /** 分组印章字（品牌母题，中文单字，不随语言切换） */
  sealChar: string
  items: DemoEntry[]
}

Page({
  data: {
    t: {
      title: 'UI 组件库',
      subtitle: '自维护原生组件 · 示例与文档',
      intro: '库简介',
      quickStart: '快速上手',
      hostIntegration: '宿主集成',
      expandHint: '展开',
      collapseHint: '收起',
    },
    lhClass: 'lh-root',
    lhThemeClass: '',
    elderly: false,
    simplifyLayout: false,
    decorativeAnimation: true,
    groups: [] as DemoGroup[],
    /** 库说明（uiDemo.* 段，语言订阅现算）：简介正文 / 快速上手步骤 / 宿主集成段落 */
    introDesc: '',
    steps: [] as string[],
    hostSteps: [] as string[],
    /** ?group= 分区直达时隐藏说明区，保持分区视图聚焦 */
    showIntro: true,
    /** 手风琴：当前展开的分组键（空 = 全部折叠） */
    openGroup: '',
    /** 缓冲页带来的 ?group 过滤键（onShow 与语言变更重算时保留） */
    _groupFilter: '',
    /** 现算分组文案的语言订阅退订函数 */
    _lhContentUnsub: null as (() => void) | null,
  },

  onLoad(options?: Record<string, string | undefined>) {
    lhPageBind(this, {
      title: 'uiDemo.title',
      subtitle: 'uiDemo.subtitle',
      intro: 'uiDemo.intro',
      quickStart: 'uiDemo.quickStart',
      hostIntegration: 'uiDemo.hostIntegration',
      expandHint: 'uiDemo.expandHint',
      collapseHint: 'uiDemo.collapseHint',
    }, 'uiDemo.title')
    this.applyGroupOptions(options)
    // 分组标签是 lhT 现算：订阅语言变更即时重算（页面在栈中时 onShow 不可靠）
    this._lhContentUnsub = lhI18nSubscribe(() => {
      this.refreshGroups()
    })
  },

  onShow() {
    // 壳桥接：宿主切换语言/主题/密度后回到文档库，先从存储重取宿主状态
    // （模块单例初始化后不自动重读 storage），再重算分组标签
    lhUiResync()
    this.refreshGroups()
  },

  onUnload() {
    this._lhContentUnsub?.()
    this._lhContentUnsub = null
    lhPageUnbind(this)
  },

  /** ?group 过滤：只渲染该分组并展开，导航栏标题设为分组名 */
  applyGroupOptions(options?: Record<string, string | undefined>) {
    this._groupFilter = options?.group || ''
    this.refreshGroups()
  },

  /** 重算分组（保留 ?group 过滤与展开态；onShow 与语言变更订阅共用） */
  refreshGroups(): void {
    const filter = this._groupFilter || undefined
    const groups = this.buildGroups(filter)
    let openGroup = this.data.openGroup
    if (filter && groups.length === 1) {
      openGroup = groups[0].key
      // 静态标题无法引用 i18n，走运行时设置（lhPageBind 的 titleKey 是全量标题）
      wx.setNavigationBarTitle({ title: groups[0].label })
    }
    this.setData({
      groups,
      openGroup,
      // 库说明与 pages/docs 缓冲页同源，但走 uiDemo.* 段（模块自给，嵌入新宿主
      // 时不依赖宿主 docs.* 命名空间）；组件总数取 catalog 现算，不硬编码
      showIntro: !filter,
      introDesc: lhT('uiDemo.introDesc', { count: LH_UI_COMPONENTS.length }),
      steps: lhTm('uiDemo.quickStartSteps'),
      hostSteps: lhTm('uiDemo.hostIntegrationSteps'),
    })
  },

  buildGroups(filter?: string): DemoGroup[] {
    // 分组与条目由 utils/lh-ui-catalog（manifest 单真源派生）驱动，
    // i18n 键约定：分组名 uiDemo.group<Pascal>、组件名 uiDemo.comp<Pascal>
    const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1)
    // 分组印章字（品牌母题，取分组名首字）
    const sealOf: Record<string, string> = { basic: '基', form: '表', feedback: '馈' }
    const all: DemoGroup[] = LH_UI_GROUPS.map((group) => ({
      key: group,
      label: lhT(`uiDemo.group${cap(group)}`),
      headLabel: '',
      sealChar: sealOf[group] || group.charAt(0).toUpperCase(),
      items: LH_UI_COMPONENTS.filter((c) => c.group === group).map((c) => ({
        name: c.name,
        label: lhT(`uiDemo.comp${cap(c.name)}`),
        path: c.path,
      })),
    }))
    const list = filter ? all.filter((g) => g.key === filter) : all
    return list.map((g) => ({
      ...g,
      headLabel: `${g.label} · ${lhT('uiDemo.compCount', { count: g.items.length })}`,
    }))
  },

  /** 组头点击：手风琴展开/收起 */
  onToggleGroup(e: WechatMiniprogram.TouchEvent) {
    const { key } = e.currentTarget.dataset as { key: string }
    this.setData({ openGroup: this.data.openGroup === key ? '' : key })
  },

  onEntry(e: WechatMiniprogram.TouchEvent) {
    const path = (e.currentTarget.dataset as { path: string }).path
    if (path) wx.navigateTo({ url: path })
  },
})

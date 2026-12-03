/**
 * lh-chart —— 统计图（bar 柱状 / line 折线 / pie 饼图）
 *
 * 结构：图例（WXSS view，可点击切换系列/扇区显隐）+ canvas[type=2d] 画布 +
 * 触摸 tooltip（WXSS view 浮层，canvas 只做 hit-test）+ 空数据态。
 * 几何 / 刻度 / 命中检测 / 格式化全部走 share `core/chart` 纯函数；canvas
 * 绘制见 render.ts；视图状态换算见 logic.ts。
 *
 * 【canvas 与红线】颜色不硬编码：几何体里的 `var(--lh-chart-series-N)` token
 * 字符串在 wxml 直接消费（WXSS 级联自动跟随明暗主题），canvas 绘制前经
 * 探针 view 的计算样式解析为具体颜色（SelectorQuery computedStyle），
 * 解析失败回退与令牌同源的 LH_CHART_FALLBACK_COLORS。探针 API 支持度列为
 * P0 真机验证项。
 *
 * 【端内降级】小程序模板不支持 SVG，share chart styles 的 SVG 形态面向
 * web 端；本端用 canvas 2d + Path2D 消费同一份几何 path 字符串。
 * --lh-chart-bar-radius 圆角 v1 不绘制。触摸坐标优先取 canvas 事件特有
 * 的相对画布 x/y，回退 clientX 减画布矩形。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  applyChartHidden,
  buildChartGeometry,
  buildChartLayout,
  buildChartViewState,
  completeProbeColors,
  hitToSelectDetail,
  hitToTooltip,
  hitTestChart,
  LH_CHART_DEFAULTS,
  LH_CHART_FALLBACK_COLORS,
  LH_CHART_PROBE_TOKENS,
  LH_CHART_TOOLTIP_HIDDEN,
  normalizeChartType,
  resolveChartLabels,
  type LhChartHit,
  type LhChartProps,
  type LhChartTooltipState,
  type LhChartViewState,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { getLhText, onLhLocaleChange } from '../../utils/locale'
import { buildCanvasTheme, drawChartScene } from './render'
import { normalizeSeries } from '@lh-ui/share/lib/core/chart/logic'

/** 实例（非响应式字段 + 本组件方法） */
interface LhChartInstance extends WxComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用；empty 切换时清空） */
  canvas: WxCanvasNode | null
  ctx: WxCanvasContext2D | null
  canvasCssWidth: number
  canvasCssHeight: number
  /** 探针 token → 具体颜色（缓存，renderChart 前刷新） */
  probeColors: Record<string, string>
  /** 图例隐藏集合（bar/line=系列序号，pie=扇区序号） */
  legendHidden: number[]
  /** 当前几何体与类目（hit-test 与重绘复用） */
  currentGeometry: ReturnType<typeof buildChartGeometry> | null
  currentLabels: string[]
  /** 最近一次命中（touchend 提交 select 事件用） */
  lastHit: LhChartHit | null
  /** 触摸落点画布矩形（clientX 兜底换算用） */
  touchRect: { left: number; top: number } | null
  /** 入场动画 rAF 句柄 */
  rafId: number
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean
  /** 非首次渲染（尺寸变化重初始化）跳过入场动画 */
  skipAnimation: boolean
  /** 语言变更订阅句柄 */
  localeUnsubscribe: (() => void) | undefined

  updateViewState(): void
  initCanvas(): void
  scheduleRender(): void
  renderChart(): void
  resolveTheme(): Promise<Record<string, string>>
  drawScene(probeColors: Record<string, string>, animated: boolean): void
  cancelAnimation(): void
  touchPoint(event: LhChartTouchEvent): { x: number; y: number } | null
  applyTouchHit(event: LhChartTouchEvent): void
  onTouchStart(this: LhChartInstance, event: LhChartTouchEvent): void
  onTouchMove(this: LhChartInstance, event: LhChartTouchEvent): void
  onTouchEnd(this: LhChartInstance, event: LhChartTouchEvent): void
  onLegendTap(this: LhChartInstance, event: { currentTarget: { dataset: { index: number } } }): void
}

/** 触摸事件形态（canvas 事件 touches 带 x/y 相对画布坐标） */
interface LhChartTouchEvent {
  touches?: Array<{ x?: number; y?: number; clientX?: number; clientY?: number }>
  changedTouches?: Array<{ x?: number; y?: number; clientX?: number; clientY?: number }>
}

/** 实例唯一 id 序号 */
let chartSeq = 0

export function createLhChartOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_CHART_DEFAULTS.type },
      data: { type: Object, value: LH_CHART_DEFAULTS.data },
      height: { type: Number, value: LH_CHART_DEFAULTS.height },
      animated: { type: Boolean, value: LH_CHART_DEFAULTS.animated },
      'show-legend': { type: Boolean, value: LH_CHART_DEFAULTS.showLegend },
      'show-tooltip': { type: Boolean, value: LH_CHART_DEFAULTS.showTooltip },
      smooth: { type: Boolean, value: LH_CHART_DEFAULTS.smooth },
      stack: { type: Boolean, value: LH_CHART_DEFAULTS.stack },
      'inner-radius': { type: Number, value: LH_CHART_DEFAULTS.innerRadius },
      'empty-text': { type: String, value: LH_CHART_DEFAULTS.emptyText },
    },

    data: {
      classes: [] as string[],
      legend: [] as LhChartViewState['legend'],
      empty: true,
      emptyText: '',
      ariaLabel: '统计图',
      canvasHeight: LH_CHART_DEFAULTS.height,
      // wxml 的 id="{{canvasId}}" 读 data 不读实例字段——attached 必须写回 data
      canvasId: '',
      tooltip: LH_CHART_TOOLTIP_HIDDEN,
    },

    observers: {
      // 多路径 observer 键：逗号紧邻不能有空格（否则微信解析整个 observer 丢弃）
      'data,type,smooth,stack,inner-radius,show-legend': function (this: LhChartInstance) {
        this.updateViewState()
        this.scheduleRender()
      },
      height: function (this: LhChartInstance) {
        this.updateViewState()
        // 画布 CSS 高度变化 → 重建后备存储（backing store）后重绘
        wx.nextTick(() => this.initCanvas())
      },
    },

    lifetimes: {
      attached(this: LhChartInstance) {
        this.canvasId = `lh-chart-${chartSeq++}`
        this.setData({ canvasId: this.canvasId })
        this.legendHidden = []
        this.probeColors = {}
        this.updateViewState()
        this.localeUnsubscribe = onLhLocaleChange(() => this.updateViewState())
      },
      ready(this: LhChartInstance) {
        if (!this.data.empty) this.initCanvas()
      },
      detached(this: LhChartInstance) {
        this.cancelAnimation()
        this.localeUnsubscribe?.()
      },
    },

    methods: {
      updateViewState(this: LhChartInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const view = buildChartViewState(props, this.legendHidden ?? [])
        this.setData({
          classes: view.classes,
          legend: view.legend,
          empty: view.empty,
          emptyText: view.emptyText || getLhText('chart.empty', '暂无数据'),
          ariaLabel: getLhText('chart.ariaLabel', '统计图'),
          canvasHeight: view.canvasHeight,
        })
      },

      initCanvas(this: LhChartInstance) {
        if (this.data.empty) {
          this.canvas = null
          this.ctx = null
          return
        }
        const query = this.createSelectorQuery() as WxSelectorQuery
        query
          .select(`#${this.canvasId}`)
          .fields({ node: true, size: true }, (res) => {
            const node = (res?.[0] ?? res) as WxNodeFields | undefined
            const canvas = node?.node
            if (!canvas || node?.width == null) {
              console.warn('[lh-ui] lh-chart canvas 节点获取失败，图表未渲染')
              return
            }
            const dpr =
              (typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo().pixelRatio : undefined) ??
              wx.getSystemInfoSync().pixelRatio ??
              1
            canvas.width = node.width * dpr
            canvas.height = (node.height ?? 0) * dpr
            const ctx = canvas.getContext('2d')
            ctx.scale(dpr, dpr)
            this.canvas = canvas
            this.ctx = ctx
            this.canvasCssWidth = node.width
            this.canvasCssHeight = node.height ?? 0
            this.skipAnimation = false
            this.renderChart()
          })
          .exec()
      },

      scheduleRender(this: LhChartInstance) {
        if (this.renderPending) return
        this.renderPending = true
        wx.nextTick(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；empty 切回 false 时节点刚重建，重初始化
          if (!this.ctx || this.data.empty === false) {
            this.initCanvas()
          } else {
            this.renderChart()
          }
        })
      },

      renderChart(this: LhChartInstance) {
        if (!this.ctx || this.data.empty) return
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const type = normalizeChartType(props.type)
        const data = (props.data ?? { series: [] }) as LhChartProps['data']
        const labels = resolveChartLabels(data)
        const normalized = normalizeSeries(data.series ?? [], labels.length)
        const visible = applyChartHidden(type, normalized, this.legendHidden ?? [])
        if (visible.length === 0) return

        const layout = buildChartLayout(type, this.canvasCssWidth, this.canvasCssHeight)
        const geom = buildChartGeometry(type, labels, visible, layout, {
          smooth: props.smooth,
          stack: props.stack,
          innerRadius: props.innerRadius,
        })
        this.currentGeometry = geom
        this.currentLabels = labels

        this.resolveTheme().then((probeColors) => {
          this.probeColors = probeColors
          this.drawScene(probeColors, props.animated !== false && !this.skipAnimation)
        })
      },

      /** 探针视图计算样式 → token 颜色映射（失败 / 超时走 completeProbeColors 回退） */
      resolveTheme(this: LhChartInstance): Promise<Record<string, string>> {
        return new Promise((resolve) => {
          let settled = false
          // computedStyle 回调在部分基础库 / 引擎下可能不触发（P0 真机验证项）——
          // 800ms 兜底：超时强制回退色板，保证 canvas 不会因此永远空白
          const timer = setTimeout(() => {
            if (!settled) {
              settled = true
              console.warn('[lh-ui] lh-chart 主题探针超时，使用回退色板')
              resolve(completeProbeColors({}))
            }
          }, 800)
          try {
            ;(this.createSelectorQuery() as WxSelectorQuery)
              .selectAll('.lh-chart__probe')
              .fields({ computedStyle: ['color'] }, (res) => {
                if (settled) return
                settled = true
                clearTimeout(timer)
                const nodes = (res ?? []) as Array<Record<string, unknown>>
                const probeColors: Record<string, string> = {}
                LH_CHART_PROBE_TOKENS.forEach((token, i) => {
                  const color = nodes[i]?.color
                  if (typeof color === 'string' && color) probeColors[token] = color
                })
                resolve(completeProbeColors(probeColors))
              })
              .exec()
          } catch (error) {
            if (!settled) {
              settled = true
              clearTimeout(timer)
              console.warn('[lh-ui] lh-chart 主题探针失败，使用回退色板：', error)
              resolve(completeProbeColors({}))
            }
          }
        })
      },

      drawScene(
        this: LhChartInstance,
        probeColors: Record<string, string>,
        animated: boolean,
      ) {
        if (!this.ctx || !this.canvas || !this.currentGeometry) return
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const type = normalizeChartType(props.type)
        const layout = buildChartLayout(type, this.canvasCssWidth, this.canvasCssHeight)
        const theme = buildCanvasTheme(probeColors, LH_CHART_FALLBACK_COLORS)
        const geom = this.currentGeometry

        if (!animated) {
          drawChartScene(this.ctx, this.canvas, type, geom, layout, this.currentLabels, theme, {
            probeColors,
            progress: 1,
          })
          return
        }

        this.cancelAnimation()
        const duration = 450
        const start = Date.now()
        const step = () => {
          const progress = Math.min(1, (Date.now() - start) / duration)
          drawChartScene(this.ctx!, this.canvas, type, geom, layout, this.currentLabels, theme, {
            probeColors,
            progress,
          })
          if (progress < 1) {
            this.rafId = this.canvas!.requestAnimationFrame(step)
          } else {
            this.rafId = 0
          }
        }
        this.rafId = this.canvas.requestAnimationFrame(step)
      },

      cancelAnimation(this: LhChartInstance) {
        if (this.rafId && this.canvas && typeof this.canvas.cancelAnimationFrame === 'function') {
          this.canvas.cancelAnimationFrame(this.rafId)
        }
        this.rafId = 0
      },

      /** 触摸点 → 画布逻辑坐标（canvas 事件 x/y 优先；兜底 clientX - 画布矩形） */
      touchPoint(this: LhChartInstance, event: LhChartTouchEvent): { x: number; y: number } | null {
        const t = event.touches?.[0] ?? event.changedTouches?.[0]
        if (!t) return null
        if (typeof t.x === 'number' && typeof t.y === 'number') return { x: t.x, y: t.y }
        if (
          typeof t.clientX === 'number' &&
          typeof t.clientY === 'number' &&
          this.touchRect
        ) {
          return { x: t.clientX - this.touchRect.left, y: t.clientY - this.touchRect.top }
        }
        return null
      },

      applyTouchHit(this: LhChartInstance, event: LhChartTouchEvent) {
        if (!this.data['show-tooltip'] || this.data.empty || !this.currentGeometry) return
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const point = this.touchPoint(event)
        if (!point) return
        const hit = hitTestChart(
          normalizeChartType(props.type),
          this.currentGeometry,
          point.x,
          point.y,
        ) as LhChartHit | null
        const currentTooltip = this.data.tooltip as LhChartTooltipState | undefined
        if (!hit) {
          if (currentTooltip?.visible) {
            this.setData({ tooltip: LH_CHART_TOOLTIP_HIDDEN })
          }
          this.lastHit = null
          return
        }
        this.lastHit = hit
        this.setData({
          tooltip: hitToTooltip(hit, normalizeChartType(props.type), this.currentGeometry),
        })
      },

      onTouchStart(this: LhChartInstance, event: LhChartTouchEvent) {
        this.applyTouchHit(event)
      },

      onTouchMove(this: LhChartInstance, event: LhChartTouchEvent) {
        this.applyTouchHit(event)
      },

      onTouchEnd(this: LhChartInstance) {
        // 抬手提交 select 事件并收起 tooltip（命中数据见 detail）
        if (this.lastHit) {
          this.triggerEvent(
            'select',
            hitToSelectDetail(this.lastHit) as unknown as Record<string, unknown>,
          )
          this.lastHit = null
        }
        const currentTooltip = this.data.tooltip as LhChartTooltipState | undefined
        if (currentTooltip?.visible) {
          this.setData({ tooltip: LH_CHART_TOOLTIP_HIDDEN })
        }
      },

      onLegendTap(this: LhChartInstance, event: { currentTarget: { dataset: { index: number } } }) {
        const index = Number(event.currentTarget?.dataset?.index)
        if (!Number.isFinite(index)) return
        const hidden = this.legendHidden ?? []
        this.legendHidden = hidden.includes(index)
          ? hidden.filter((i) => i !== index)
          : hidden.concat(index)
        this.updateViewState()
        this.scheduleRender()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhChartOptions())
}

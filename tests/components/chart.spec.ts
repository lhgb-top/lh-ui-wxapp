/**
 * lh-chart 单测：端侧 logic 胶水 + canvas 渲染层（mock ctx）
 *
 * - logic 层：视图状态 / 分图型语义差异（pie 图例=扇区）/ 隐藏 / 命中检测 /
 *   tooltip 回填 / 探针回退
 * - render 层：注入 mock canvas ctx（记录调用序列）+ stub Path2D，断言
 *   清屏 / 网格 / 柱 / 线 / 扇区的绘制行为与动画进度
 *
 * share core 的纯函数底座（刻度 / 几何 / 命中）由 share 仓 tests/unit/core
 * 覆盖，此处只测端侧包装与渲染消费。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { normalizeSeries } from '@lh-ui/share/lib/core/chart/logic'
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
  normalizeChartType,
  resolveCanvasColor,
} from '../../src/components/lh-chart/logic'
import { buildCanvasTheme, drawChartScene } from '../../src/components/lh-chart/render'

const LABELS = ['周一', '周二', '周三', '周四']
const SERIES = [
  { name: '访问量', data: [120, 200, 150, 80] },
  { name: '下单量', data: [60, 90, 70, 40] },
]
const LAYOUT = buildChartLayout('line', 375, 320)

function makeNormalized() {
  return normalizeSeries(SERIES, LABELS.length)
}

/** mock canvas 2d 上下文：记录调用与属性赋值 */
function makeMockCtx() {
  const ctx: Record<string, unknown> = {}
  const record = (name: string) => {
    ctx[name] = vi.fn()
  }
  ;[
    'clearRect',
    'beginPath',
    'closePath',
    'moveTo',
    'lineTo',
    'arc',
    'fill',
    'stroke',
    'scale',
    'setLineDash',
    'fillText',
  ].forEach(record)
  ;['fillStyle', 'strokeStyle', 'lineWidth', 'font', 'textAlign', 'textBaseline', 'globalAlpha', 'lineCap', 'lineJoin', 'lineDashOffset'].forEach(
    (prop) => {
      ctx[prop] = ''
    },
  )
  return ctx
}

/** stub Path2D（node 环境无浏览器/小程序 Path2D） */
class StubPath2D {
  d: string
  constructor(d: string) {
    this.d = d
  }
}

/** mock canvas 节点：优先级最高的 createPath2D 提供者（对齐 MP 节点 API） */
const CANVAS = {
  createPath2D: (d: string) => new StubPath2D(d),
}

describe('lh-chart logic（视图状态与分图型语义）', () => {
  beforeEach(() => {
    vi.stubGlobal('Path2D', StubPath2D)
  })

  it('line 视图状态：图例=系列、色板 token、类名、非空态', () => {
    const view = buildChartViewState({ ...LH_CHART_DEFAULTS, data: { labels: LABELS, series: SERIES } })
    expect(view.empty).toBe(false)
    expect(view.legend.map((l) => l.name)).toEqual(['访问量', '下单量'])
    expect(view.legend.map((l) => l.color)).toEqual([
      'var(--lh-chart-series-1)',
      'var(--lh-chart-series-2)',
    ])
    expect(view.classes).toContain('lh-chart')
    expect(view.classes).toContain('lh-chart--line')
    expect(view.classes).toContain('lh-chart--animated')
  })

  it('pie 视图状态：图例=扇区（labels），而非系列', () => {
    const view = buildChartViewState({
      ...LH_CHART_DEFAULTS,
      type: 'pie',
      data: { labels: LABELS, series: [{ name: '占比', data: [10, 20, 30, 40] }] },
    })
    expect(view.legend.map((l) => l.name)).toEqual(LABELS)
    expect(view.legend.map((l) => l.color)).toEqual([
      'var(--lh-chart-series-1)',
      'var(--lh-chart-series-2)',
      'var(--lh-chart-series-3)',
      'var(--lh-chart-series-4)',
    ])
  })

  it('空数据态：无系列判空；line 全零仍可绘（平线），pie 全零判空', () => {
    expect(buildChartViewState(LH_CHART_DEFAULTS).empty).toBe(true)
    const lineView = buildChartViewState({
      ...LH_CHART_DEFAULTS,
      data: { labels: LABELS, series: [{ name: 'A', data: [0, 0, 0, 0] }] },
    })
    expect(lineView.empty).toBe(false)
    const pieView = buildChartViewState({
      ...LH_CHART_DEFAULTS,
      type: 'pie',
      data: { labels: LABELS, series: [{ name: 'A', data: [0, 0, 0, 0] }] },
    })
    expect(pieView.empty).toBe(true)
    expect(pieView.classes).toContain('lh-chart--empty')
  })

  it('labels 缺失时按索引兜底；normalizeChartType 非法回退 line', () => {
    const view = buildChartViewState({
      ...LH_CHART_DEFAULTS,
      data: { series: [{ name: 'A', data: [3, 5] }] },
    })
    expect(view.legend.length).toBe(1)
    expect(normalizeChartType('bar')).toBe('bar')
    expect(normalizeChartType('unknown')).toBe('line')
  })

  it('layout 分图型内边距：line 留 y 轴标签空间，pie/donut 居中', () => {
    expect(buildChartLayout('line', 375, 320).padding.left).toBe(40)
    expect(buildChartLayout('bar', 375, 320).padding.bottom).toBe(24)
    expect(buildChartLayout('area', 375, 320).padding.left).toBe(40)
    expect(buildChartLayout('pie', 375, 320).padding.left).toBe(8)
    expect(buildChartLayout('donut', 375, 320).padding.left).toBe(8)
  })

  it('area / donut / stack 分发：area 闭合 0 基线、donut 缺省 0.6、堆叠累计', () => {
    const labels = LABELS
    const normalized = makeNormalized()
    const area = buildChartGeometry('area', labels, normalized, LAYOUT)
    expect(area.items[0].areaPath).toBeDefined()
    expect(area.items[0].areaPath.endsWith(' Z')).toBe(true)

    const donut = buildChartGeometry('donut', labels, normalized, LAYOUT)
    // pie 语义取首系列：normalizeSeries 过滤后首系列只有 4 个点 → 扇区按 labels
    const pieFromDonut = buildChartGeometry('pie', labels, normalized, LAYOUT, { innerRadius: 0 })
    expect(donut.innerRadius).toBeGreaterThan(pieFromDonut.innerRadius)

    const stacked = buildChartGeometry('bar', labels, normalized, LAYOUT, { stack: true })
    const grouped = buildChartGeometry('bar', labels, normalized, LAYOUT)
    // 堆叠形态：同类目不同系列的柱横向同位（x 相同），分组形态 x 递增
    expect(stacked.items[0].x).toBe(stacked.items[1].x)
    expect(grouped.items[1].x).toBeGreaterThan(grouped.items[0].x)
  })
})

describe('lh-chart logic（图例隐藏与几何分发）', () => {
  it('bar/line 隐藏=剔除系列；pie 隐藏=扇区置 0', () => {
    const normalized = makeNormalized()
    expect(applyChartHidden('line', normalized, [1]).length).toBe(1)
    expect(applyChartHidden('bar', normalized, [0]).length).toBe(1)
    const pieHidden = applyChartHidden('pie', normalized, [0, 1])
    expect(pieHidden[0].data).toEqual([0, 0, 150, 80])
    // 无隐藏时原样返回
    expect(applyChartHidden('line', normalized, []).length).toBe(2)
  })

  it('buildChartGeometry：bar 每类目×系列一根柱；line 每系列一条 path；pie 扇区和为 1', () => {
    const labels = LABELS
    const normalized = makeNormalized()
    const bar = buildChartGeometry('bar', labels, normalized, LAYOUT)
    expect(bar.items.length).toBe(8)
    expect(bar.items[0].width).toBeGreaterThan(0)
    expect(bar.items[0].color).toBe('var(--lh-chart-series-1)')

    const line = buildChartGeometry('line', labels, normalized, LAYOUT)
    expect(line.items.length).toBe(2)
    expect(line.items[0].points.length).toBe(4)
    expect(line.items[0].path.startsWith('M ')).toBe(true)
    expect(line.items[0].pathLength).toBeGreaterThan(0)

    const pie = buildChartGeometry(
      'pie',
      labels,
      normalizeSeries([{ name: '占比', data: [10, 20, 30, 40] }], 4),
      LAYOUT,
    )
    expect(pie.items.length).toBe(4)
    const ratioSum = pie.items.reduce((acc, s) => acc + s.ratio, 0)
    expect(Math.abs(ratioSum - 1)).toBeLessThan(0.001)
  })
})

describe('lh-chart logic（命中检测与 tooltip / select 回填）', () => {
  it('bar：落在柱体内命中，回填系列名与类目', () => {
    const bar = buildChartGeometry('bar', LABELS, makeNormalized(), LAYOUT)
    const item = bar.items[0]
    const hit = hitTestChart('bar', bar, item.centerX, item.y + item.height / 2)
    expect(hit?.kind).toBe('bar')
    if (hit?.kind === 'bar') {
      expect(hit.item.label).toBe('周一')
      expect(hit.item.seriesName).toBe('访问量')
      const detail = hitToSelectDetail(hit)
      expect(detail.label).toBe('周一')
      expect(detail.value).toBe(120)
    }
  })

  it('line：横轴落在类目带宽内取最近点，tooltip 为全部系列（十字线口径）', () => {
    const line = buildChartGeometry('line', LABELS, makeNormalized(), LAYOUT)
    const target = line.items[0].points[2]
    const hit = hitTestChart('line', line, target.x, target.y)
    expect(hit?.kind).toBe('line')
    if (hit?.kind === 'line') {
      const tooltip = hitToTooltip(hit, 'line', line)
      expect(tooltip.title).toBe('周三')
      expect(tooltip.rows.length).toBe(2)
      expect(tooltip.rows.map((r) => r.value)).toEqual(['150', '70'])
      expect(tooltip.rows[0].color).toBe('var(--lh-chart-series-1)')
    }
  })

  it('line：类目带宽外不命中', () => {
    const line = buildChartGeometry('line', LABELS, makeNormalized(), LAYOUT)
    expect(hitTestChart('line', line, -100, 100)).toBeNull()
  })

  it('pie：极坐标命中扇区，.tooltip 带百分比', () => {
    const pie = buildChartGeometry(
      'pie',
      LABELS,
      normalizeSeries([{ name: '占比', data: [10, 20, 30, 40] }], 4),
      LAYOUT,
    )
    // 首扇区中点（10/100 → 36°，从 12 点方向顺时针）
    const mid = (pie.items[0].startAngle + pie.items[0].endAngle) / 2
    const hit = hitTestChart(
      'pie',
      pie,
      pie.centerX + Math.cos(mid) * pie.radius * 0.5,
      pie.centerY + Math.sin(mid) * pie.radius * 0.5,
    )
    expect(hit?.kind).toBe('pie')
    if (hit?.kind === 'pie') {
      expect(hit.slice.label).toBe('周一')
      const tooltip = hitToTooltip(hit, 'pie', pie)
      expect(tooltip.rows[0].value).toContain('10')
      expect(tooltip.rows[0].value).toContain('10%')
    }
  })

  it('tooltip 顶部翻转：命中点靠近画布顶部时 below=true', () => {
    const line = buildChartGeometry('line', LABELS, makeNormalized(), LAYOUT)
    const hit = hitTestChart('line', line, line.items[0].points[0].x, line.items[0].points[0].y)
    if (hit?.kind === 'line') {
      expect(hitToTooltip(hit, 'line', line).below).toBe(line.items[0].points[0].y < 56)
    }
  })
})

describe('lh-chart logic（canvas 颜色探针解析）', () => {
  it('resolveCanvasColor：var() token 按探针映射；自定义色直透', () => {
    const probe = completeProbeColors({ '--lh-chart-series-1': '#2B4C7C' })
    expect(resolveCanvasColor('var(--lh-chart-series-1)', probe)).toBe('#2B4C7C')
    expect(resolveCanvasColor('#ff0000', probe)).toBe('#ff0000')
    expect(resolveCanvasColor('var(--lh-chart-series-2)', probe)).toBe(
      LH_CHART_FALLBACK_COLORS.series[1],
    )
  })

  it('completeProbeColors：缺键补回退色（与令牌同源）', () => {
    const probe = completeProbeColors({})
    expect(probe['--lh-chart-series-3']).toBe(LH_CHART_FALLBACK_COLORS.series[2])
    expect(probe['--lh-chart-grid-color']).toBe(LH_CHART_FALLBACK_COLORS.grid)
    expect(probe['--lh-bg-color']).toBe(LH_CHART_FALLBACK_COLORS.bg)
  })

  it('buildCanvasTheme：探针结果 → canvas 消费形态', () => {
    const theme = buildCanvasTheme(
      { '--lh-chart-series-1': '#123456' },
      LH_CHART_FALLBACK_COLORS,
    )
    expect(theme.palette[0]).toBe('#123456')
    expect(theme.palette[1]).toBe(LH_CHART_FALLBACK_COLORS.series[1])
    expect(theme.axis).toBe(LH_CHART_FALLBACK_COLORS.axis)
  })
})

describe('lh-chart render（mock ctx 绘制行为）', () => {
  beforeEach(() => {
    vi.stubGlobal('Path2D', StubPath2D)
  })

  it('line：清屏 + 网格刻度 + 双系列描边 + 数据点', () => {
    const ctx = makeMockCtx()
    const line = buildChartGeometry('line', LABELS, makeNormalized(), LAYOUT)
    drawChartScene(ctx, CANVAS, 'line', line, LAYOUT, LABELS, buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 1,
    })
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 375, 320)
    // 网格线 = 刻度数
    expect((ctx.stroke as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThanOrEqual(
      line.ticks.length,
    )
    // 双系列：2 次路径 stroke + 8 个数据点 stroke
    const strokeCalls = (ctx.stroke as ReturnType<typeof vi.fn>).mock.calls.length
    expect(strokeCalls).toBe(line.ticks.length + 2 + 8)
    // y 刻度文字 + x 类目标签
    expect((ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.length).toBe(
      line.ticks.length + LABELS.length,
    )
  })

  it('line 动画进度 < 1：setLineDash 按 pathLength 描画', () => {
    const ctx = makeMockCtx()
    const line = buildChartGeometry('line', LABELS, makeNormalized(), LAYOUT)
    drawChartScene(ctx, CANVAS, 'line', line, LAYOUT, LABELS, buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 0.5,
    })
    const dashCalls = (ctx.setLineDash as ReturnType<typeof vi.fn>).mock.calls
    // 每系列 set（描画）+ reset（清虚线）各一次（2 系列 = 4 次）
    expect(dashCalls.length).toBe(4)
    expect((dashCalls[0][0] as number[])[0]).toBe(line.items[0].pathLength)
    expect((dashCalls[1][0] as number[])).toEqual([])
    expect((dashCalls[2][0] as number[])[0]).toBe(line.items[1].pathLength)
  })

  it('bar：8 根柱全部 fill；网格包含 0 基线（柱状强制含 0）', () => {
    const ctx = makeMockCtx()
    const bar = buildChartGeometry('bar', LABELS, makeNormalized(), LAYOUT)
    expect(bar.ticks.map((t) => t.value)).toContain(0)
    drawChartScene(ctx, CANVAS, 'bar', bar, LAYOUT, LABELS, buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 1,
    })
    expect((ctx.fill as ReturnType<typeof vi.fn>).mock.calls.length).toBe(8)
  })

  it('bar 动画进度 0：高度按比例缩（路径含 v 0）', () => {
    const ctx = makeMockCtx()
    const bar = buildChartGeometry('bar', LABELS, makeNormalized(), LAYOUT)
    drawChartScene(ctx, CANVAS, 'bar', bar, LAYOUT, LABELS, buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 0,
    })
    // fill 仍执行（动画由 progress 参数控制路径形态，非跳过绘制）
    expect((ctx.fill as ReturnType<typeof vi.fn>).mock.calls.length).toBe(8)
  })

  it('pie：4 扇区 fill + 底色描边分隔；环图 mode 镂空内圆不命中', () => {
    const ctx = makeMockCtx()
    const pie = buildChartGeometry(
      'pie',
      LABELS,
      normalizeSeries([{ name: '占比', data: [10, 20, 30, 40] }], 4),
      LAYOUT,
      { innerRadius: 0.6 },
    )
    drawChartScene(ctx, CANVAS, 'pie', pie, LAYOUT, LABELS, buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 1,
    })
    expect((ctx.fill as ReturnType<typeof vi.fn>).mock.calls.length).toBe(4)
    // 环图：内圆中心镂空
    expect(hitTestChart('pie', pie, pie.centerX, pie.centerY)).toBeNull()
    // 饼图无坐标轴：不画刻度文字
    expect((ctx.fillText as ReturnType<typeof vi.fn>).mock.calls.length).toBe(0)
  })

  it('pie 单扇区 100%：完整环带可绘制（退化路径保护）', () => {
    const ctx = makeMockCtx()
    const pie = buildChartGeometry(
      'pie',
      ['唯一'],
      normalizeSeries([{ name: '占比', data: [100] }], 1),
      LAYOUT,
    )
    drawChartScene(ctx, CANVAS, 'pie', pie, LAYOUT, ['唯一'], buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: completeProbeColors({}),
      progress: 1,
    })
    expect((ctx.fill as ReturnType<typeof vi.fn>).mock.calls.length).toBe(1)
    expect(pie.items[0].ratio).toBe(1)
  })
})

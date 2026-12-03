/**
 * 风默文学 · 间距容器
 *
 * flex + gap 布局容器：统一子项间距与对齐，替代手工 margin。
 * size 支持预设档位 / 数字（rpx）/ [水平, 垂直] 二元组，走内联样式。
 */

interface LhSpaceData {
  spaceStyle: string
}

/** 预设档位 → 令牌（与 lh-tokens 间距尺度对齐） */
const LH_SPACE_PRESETS: Record<string, string> = {
  micro: 'var(--lh-space-micro)',
  xs: 'var(--lh-space-xs)',
  sm: 'var(--lh-space-sm)',
  md: 'var(--lh-space-md)',
  lg: 'var(--lh-space-lg)',
  xl: 'var(--lh-space-xl)',
  xxl: 'var(--lh-space-xxl)',
}

/** size 输入 → [column-gap, row-gap]（数字按 rpx） */
function resolveGaps(size: unknown): [string, string] {
  if (typeof size === 'number') return [`${size}rpx`, `${size}rpx`]
  if (Array.isArray(size) && size.length >= 2) {
    const [h, v] = size as [unknown, unknown]
    return [toGap(h), toGap(v)]
  }
  const preset = LH_SPACE_PRESETS[String(size ?? '')]
  return preset ? [preset, preset] : [LH_SPACE_PRESETS.md, LH_SPACE_PRESETS.md]
}

function toGap(v: unknown): string {
  if (typeof v === 'number') return `${v}rpx`
  return LH_SPACE_PRESETS[String(v ?? '')] ?? LH_SPACE_PRESETS.md
}

/** alignment → align-items 值 */
function resolveAlign(alignment: string): string {
  const map: Record<string, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    baseline: 'baseline',
    stretch: 'stretch',
  }
  return map[alignment] || 'flex-start'
}

Component({
  properties: {
    /** 排列方向：horizontal（默认）/ vertical */
    direction: { type: String, value: 'horizontal' },
    /** 间距：预设档位（xs~xxl）/ 数字 rpx / [水平, 垂直] */
    size: { type: null, value: 'md' },
    /** 允许换行（仅水平方向生效） */
    wrap: { type: Boolean, value: true },
    /** 对齐：start / center / end / baseline / stretch */
    alignment: { type: String, value: 'start' },
  },

  data: {
    spaceStyle: '',
  } as LhSpaceData,

  observers: {
    'direction, size, wrap, alignment'() {
      this.computeStyle()
    },
  },

  lifetimes: {
    attached() {
      this.computeStyle()
    },
  },

  methods: {
    computeStyle() {
      const { size, alignment, wrap } = this.properties as {
        size: unknown
        alignment: string
        wrap: boolean
      }
      const [col, row] = resolveGaps(size)
      const decls = [`column-gap: ${col}`, `row-gap: ${row}`]
      const align = resolveAlign(alignment)
      if (align !== 'flex-start') decls.push(`align-items: ${align}`)
      if (wrap) decls.push('flex-wrap: wrap')
      this.setData({ spaceStyle: decls.map((d) => `${d};`).join(' ') } as LhSpaceData)
    },
  },
})

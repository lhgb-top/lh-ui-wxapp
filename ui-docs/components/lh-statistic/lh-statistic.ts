/**
 * lh-ui · 统计数值 Statistic
 *
 * API 对齐 @lh-ui 家族契约（title / value / precision / separator / prefix /
 * suffix）。展示型：数值按 precision 定位 + separator 千分位格式化，
 * 前后缀走属性（前缀图标等装饰由调用方在 slot 外实现）。
 */

interface LhStatisticData {
  /** 格式化后的展示值 */
  displayValue: string
}

/** 数值 → 定位 + 千分位字符串（非数字原样返回） */
function formatValue(value: number | string, precision: number, separator: string): string {
  if (typeof value === 'string') return value
  if (!Number.isFinite(value)) return String(value ?? '')
  const fixed = precision > 0 ? value.toFixed(precision) : String(Math.round(value))
  if (!separator) return fixed
  const [intPart, fracPart] = fixed.split('.')
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return fracPart !== undefined ? `${withSep}.${fracPart}` : withSep
}

Component({
  properties: {
    /** 标题（数值之上的说明文字） */
    title: { type: String, value: '' },
    /** 数值（数字或已有格式化的字符串） */
    value: { type: null, value: null },
    /** 小数位数（0 = 整数） */
    precision: { type: Number, value: 0 },
    /** 千分位分隔符（'' = 不分隔） */
    separator: { type: String, value: ',' },
    /** 前缀（如货币符号） */
    prefix: { type: String, value: '' },
    /** 后缀（如单位） */
    suffix: { type: String, value: '' },
  },

  data: {
    displayValue: '',
  } as LhStatisticData,

  observers: {
    'value, precision, separator'() {
      const { value, precision, separator } = this.properties as {
        value: number | string | null
        precision: number
        separator: string
      }
      const core = value === null || value === undefined ? '' : formatValue(value, precision, separator)
      this.setData({ displayValue: core })
    },
  },

  lifetimes: {
    attached() {
      if (!this.data.displayValue) {
        const { value, precision, separator } = this.properties as {
          value: number | string | null
          precision: number
          separator: string
        }
        const core = value === null || value === undefined ? '' : formatValue(value, precision, separator)
        this.setData({ displayValue: core })
      }
    },
  },
})

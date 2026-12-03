/**
 * 风默文学 · 通用图标
 *
 * 渲染 utils/icons.ts 的 base64 svg 图标（Tabler outline 线性集）：
 *   name   图标名（LhIconName）
 *   tone   语义描边色：ink（默认）/ subtle / accent
 *   size   sm 32 / md 40 / lg 48 / xl 64rpx
 *   ariaLabel  非空时读屏播报，空则 aria-hidden 作装饰
 *
 * 主题自适应：订阅 lhThemeSubscribe（与 custom-tab-bar 同款组件级链路），
 * 明暗切换时重取 light/dark 变体 src。图标在内容流中默认 flex-shrink:0。
 */

import { lhIconSrc, type LhIconName, type LhIconTone } from '../../core/icons'
import { lhEffectiveTheme, lhGetTheme, lhThemeSubscribe, type LhTheme } from '../../core/theme'

interface LhIconData {
  src: string
  /** 主题订阅退订函数（非渲染态，存 data 避免实例字段 typing 开销） */
  _lhIconUnsub: (() => void) | null
}

Component({
  properties: {
    name: { type: String, value: '' },
    tone: { type: String, value: 'ink' },
    size: { type: String, value: 'md' },
    ariaLabel: { type: String, value: '' },
  },

  data: {
    src: '',
    _lhIconUnsub: null,
  } as LhIconData,

  lifetimes: {
    attached() {
      const data = this.data as LhIconData
      data._lhIconUnsub = lhThemeSubscribe((theme: LhTheme) => this.resolve(theme))
      this.resolve()
    },
    detached() {
      const data = this.data as LhIconData
      if (data._lhIconUnsub) {
        data._lhIconUnsub()
        data._lhIconUnsub = null
      }
    },
  },

  observers: {
    'name, tone'() {
      this.resolve()
    },
  },

  methods: {
    resolve(theme?: LhTheme) {
      const { name, tone } = this.properties as { name: string; tone: string }
      if (!name) {
        this.setData({ src: '' })
        return
      }
      // 图标源只存一份 SVG，颜色按 tone × 明暗在运行期烘焙（lhIconSrc 内部带缓存）
      const effective = lhEffectiveTheme(theme ?? lhGetTheme())
      this.setData({
        src: lhIconSrc(name as LhIconName, tone as LhIconTone, effective === 'dark' ? 'dark' : 'light'),
      })
    },
  },
})

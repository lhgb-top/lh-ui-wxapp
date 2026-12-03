/**
 * 风默文学 · 头像
 *
 * 图片 → 图标 → 文字首字三级回退：src 为空或加载失败时依次降级。
 * 图片走内置 <image mode>（fit 映射：scale-down 无完全等价取 aspectFit）。
 */

/** CSS object-fit → 小程序 <image> mode 映射 */
const LH_AVATAR_FIT_TO_MODE: Record<string, string> = {
  fill: 'scaleToFill',
  contain: 'aspectFit',
  cover: 'aspectFill',
  none: 'center',
  'scale-down': 'aspectFit',
}

/** 取首字（按码点，兼容 emoji 代理对） */
function firstChar(text: string): string {
  if (!text) return ''
  const iterator = text[Symbol.iterator]()
  const first = iterator.next()
  return first.done ? '' : first.value
}

interface LhAvatarData {
  mode: string
  showImage: boolean
  displayText: string
}

Component({
  properties: {
    /** 图片地址；为空时依次回退到图标、文字 */
    src: { type: String, value: '' },
    /** 替代文本（无障碍名称 + 失败兜底） */
    alt: { type: String, value: '' },
    /** 图标名（LhIconName；src 为空或失败时展示） */
    icon: { type: String, value: '' },
    /** 文字头像内容（src 与 icon 都缺省时取首字展示） */
    text: { type: String, value: '' },
    /** 形状：circle（默认）/ square */
    shape: { type: String, value: 'circle' },
    /** 尺寸：sm / md（默认）/ lg / xl */
    size: { type: String, value: 'md' },
    /** 图片裁剪模式（映射 <image> mode） */
    fit: { type: String, value: 'cover' },
  },

  data: {
    mode: 'aspectFill',
    showImage: false,
    displayText: '',
    loadError: false,
  } as LhAvatarData & { loadError: boolean },

  observers: {
    'src, icon, text, shape, size, fit'() {
      // src 变化重置加载失败态（loadError 只在事件回调里置 true）
      this.setData({ loadError: false })
      this.computeView()
    },
  },

  lifetimes: {
    attached() {
      this.computeView()
    },
  },

  methods: {
    computeView() {
      const { src, fit, text } = this.properties as { src: string; fit: string; text: string }
      this.setData({
        mode: LH_AVATAR_FIT_TO_MODE[fit] || 'aspectFill',
        showImage: Boolean(src),
        displayText: firstChar(text),
      } as LhAvatarData)
    },
    onImgError() {
      this.setData({ loadError: true })
      this.triggerEvent('error', {})
    },
  },
})

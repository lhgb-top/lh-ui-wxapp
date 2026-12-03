/**
 * 风默文学 · 对话框
 *
 * 页面级遮罩弹窗。滚动穿透用 catchtouchmove 拦截（小程序无 DOM 解法）。
 * visible 受控，关闭经 bind:close 上抛 { reason: 'modalClick' | 'close' }。
 * closeOnPressEscape 声明保留（API 对齐）但端上无 ESC 键，不生效。
 */

interface LhDialogData {
  /** 弹层内联样式（top / zIndex / width） */
  popperStyle: string
}

const LH_DIALOG_Z_INDEX = 1000

Component({
  properties: {
    /** 是否展示 */
    visible: { type: Boolean, value: false },
    /** 标题（空则不渲染头部） */
    title: { type: String, value: '' },
    /** 宽度（数字补 rpx，字符串原样） */
    width: { type: null, value: '' },
    /** 距顶偏移（CSS 值原样） */
    top: { type: String, value: '' },
    /** 锁滚动（遮罩 catchtouchmove） */
    lockScroll: { type: Boolean, value: true },
    /** 点遮罩关闭 */
    closeOnClickModal: { type: Boolean, value: true },
    /** ESC 关闭（端上忽略，声明对齐） */
    closeOnPressEscape: { type: Boolean, value: true },
    /** 位置：center（默认）/ top / bottom */
    position: { type: String, value: 'center' },
    /** 层级基准（默认 1000） */
    zIndex: { type: Number, value: LH_DIALOG_Z_INDEX },
  },

  data: {
    popperStyle: '',
  } as LhDialogData,

  observers: {
    'visible, title, width, top, position, zIndex'() {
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
      const { top, zIndex, width, position } = this.properties as {
        top: string
        zIndex: number
        width: string | number
        position: string
      }
      const decls: string[] = [`z-index: ${zIndex || LH_DIALOG_Z_INDEX}`]
      if (top) decls.push(`top: ${top}`)
      if (width !== '' && width !== undefined && width !== null) {
        decls.push(`width: ${typeof width === 'number' ? `${width}rpx` : String(width)}`)
      }
      if (position !== 'center') decls.push(`align-self: ${position === 'top' ? 'flex-start' : 'flex-end'}`)
      this.setData({ popperStyle: decls.map((d) => `${d};`).join(' ') } as LhDialogData)
    },

    onModalClick() {
      if ((this.properties as { closeOnClickModal: boolean }).closeOnClickModal) {
        this.triggerEvent('close', { reason: 'modalClick' })
      }
    },

    onClose() {
      this.triggerEvent('close', { reason: 'close' })
    },

    noop() {
      /* catchtouchmove 拦截滚动穿透 */
    },
  },
})

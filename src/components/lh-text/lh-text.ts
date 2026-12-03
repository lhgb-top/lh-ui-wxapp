/**
 * lh-text —— 文本
 *
 * 排版级别 / 语义色 / 布尔修饰 / 省略全部走 share core 纯函数；
 * copyable 按钮端内以 copy-text 为内容来源走 wx.setClipboardData。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getCopyText,
  getEllipsisStyleString,
  getTextClasses,
  LH_TEXT_DEFAULTS,
} from './logic'
import type { LhTextProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhTextInstance extends WxComponentInstance {
  copied: boolean
  copyTimer: ReturnType<typeof setTimeout> | undefined
  buildViewState(): void
}

export function createLhTextOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      level: { type: String, value: LH_TEXT_DEFAULTS.level },
      type: { type: String, value: LH_TEXT_DEFAULTS.type },
      strong: { type: Boolean, value: LH_TEXT_DEFAULTS.strong },
      italic: { type: Boolean, value: LH_TEXT_DEFAULTS.italic },
      underline: { type: Boolean, value: LH_TEXT_DEFAULTS.underline },
      mark: { type: Boolean, value: LH_TEXT_DEFAULTS.mark },
      code: { type: Boolean, value: LH_TEXT_DEFAULTS.code },
      ellipsis: { type: null, value: LH_TEXT_DEFAULTS.ellipsis },
      copyable: { type: Boolean, value: LH_TEXT_DEFAULTS.copyable },
      'copy-label': { type: String, value: LH_TEXT_DEFAULTS.copyLabel },
      'copy-text': { type: String, value: LH_TEXT_DEFAULTS.copyText },
      disabled: { type: Boolean, value: LH_TEXT_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      ellipsisStyle: '',
      // kebab 属性 wxml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      copyLabel: '',
      showCopy: false,
      copied: false,
    },

    observers: {
      'level, type, strong, italic, underline, mark, code, ellipsis, copyable, disabled':
        function (this: LhTextInstance) {
          this.buildViewState()
        },
    },

    lifetimes: {
      attached(this: LhTextInstance) {
        this.copied = false
        this.buildViewState()
      },
      detached(this: LhTextInstance) {
        if (this.copyTimer) {
          clearTimeout(this.copyTimer)
          this.copyTimer = undefined
        }
      },
    },

    methods: {
      buildViewState(this: LhTextInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTextProps
        this.setData({
          classes: getTextClasses(props),
          ellipsisStyle: getEllipsisStyleString(props),
          copyLabel: props.copyLabel,
          showCopy: props.copyable && !props.disabled,
        })
      },
      onCopy(this: LhTextInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTextProps
        const text = getCopyText(props)
        wx.setClipboardData({
          data: text,
          success: () => {
            this.triggerEvent('copy', { text })
            // 复制成功反馈：文案短暂切为已复制（1.5s 回正，同 uniapp 口径）
            this.setData({ copied: true })
            if (this.copyTimer) clearTimeout(this.copyTimer)
            this.copyTimer = setTimeout(() => {
              this.setData({ copied: false })
              this.copyTimer = undefined
            }, 1500)
          },
        })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTextOptions())
}

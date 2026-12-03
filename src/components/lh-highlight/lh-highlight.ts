/**
 * lh-highlight —— 微信小程序原生 Highlight 高亮组件（新组件族批次 2）
 *
 * 无平台特化：关键词分段 / 命中计数 / 截断 / 无障碍标签全部消费 share
 * core/highlight 纯函数。keywords 兼容数组与单字符串两种形态（type: null
 * 声明不做类型强制，字符串原样进 logic 层归一）。无事件、无内部态：
 * content / keywords / case-sensitive / highlight-class / highlight-style /
 * max-length / highlight-label 任一变化即重算视图状态。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { createLhHighlightViewState, type LhHighlightViewState } from './logic'
import type { LhHighlightProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhHighlightInstance extends WxComponentInstance {
  readProps(): LhHighlightProps
  refresh(): void
}

export function createLhHighlightOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      content: { type: String, value: '' },
      // type: null：不做类型强制，字符串形态原样透传给 logic 层归一
      keywords: { type: null, value: [] },
      'case-sensitive': { type: Boolean, value: false },
      'highlight-class': { type: String, value: '' },
      'highlight-style': { type: String, value: '' },
      // type: null：null 表示不截断，数字表示最大长度
      'max-length': { type: null, value: null },
      'highlight-label': { type: String, value: '' },
    },

    data: {
      segments: [] as LhHighlightViewState['segments'],
      classes: [] as string[],
      ariaLabel: '',
    },

    lifetimes: {
      attached(this: LhHighlightInstance) {
        this.refresh()
      },
    },

    observers: {
      'content, keywords, case-sensitive, highlight-class, highlight-style, max-length, highlight-label':
        function (this: LhHighlightInstance) {
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhHighlightInstance): LhHighlightProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          content: (props.content as string) || '',
          keywords: (props.keywords as string | string[]) ?? [],
          caseSensitive: (props.caseSensitive as boolean) ?? false,
          highlightClass: (props.highlightClass as string) || undefined,
          highlightStyle: (props.highlightStyle as string) || undefined,
          maxLength:
            props.maxLength === null || props.maxLength === undefined
              ? undefined
              : (props.maxLength as number),
          highlightLabel: (props.highlightLabel as string) || undefined,
        }
      },

      refresh(this: LhHighlightInstance): void {
        const props = this.readProps()
        const view: LhHighlightViewState = createLhHighlightViewState(props)
        this.setData(view)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhHighlightOptions())
}

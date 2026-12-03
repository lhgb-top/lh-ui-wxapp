/**
 * lh-affix —— 固钉
 *
 * 结构：占位节点（fixed 时撑住原文档流空间）+ 吸附根（share scss 的
 * --fixed 修饰承载 position:fixed）。位置由 scrollTop prop 注入驱动，
 * 度量走 createSelectorQuery（ready 之后）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getAffixClasses,
  getAffixPlaceholderStyle,
  getAffixStyle,
  isAffixFixedState,
  LH_AFFIX_DEFAULTS,
} from './logic'
import type { LhAffixProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { measureRect } from '../../utils/measure'
import { getWindowViewport } from '../../utils/measure'

interface LhAffixInstance extends WxComponentInstance {
  updateFixed(): Promise<void>
}

export function createLhAffixOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'offset-top': { type: Number, value: LH_AFFIX_DEFAULTS.offsetTop },
      'offset-bottom': { type: Number, value: LH_AFFIX_DEFAULTS.offsetBottom },
      target: { type: String, value: LH_AFFIX_DEFAULTS.target },
      'scroll-top': { type: Number, value: LH_AFFIX_DEFAULTS.scrollTop },
    },

    data: {
      classes: [] as string[],
      fixed: false,
      affixStyle: '',
      placeholderStyle: '',
    },

    observers: {
      'scroll-top, offset-top, offset-bottom': function (this: LhAffixInstance) {
        void this.updateFixed()
      },
    },

    lifetimes: {
      attached(this: LhAffixInstance) {
        this.setData({ classes: getAffixClasses(false) })
      },
      ready(this: LhAffixInstance) {
        // 首测：挂载后若已注入 scrollTop，先按当前位置判一次
        const props = normalizePropsKeys(this.properties) as unknown as LhAffixProps
        if (props.scrollTop != null) void this.updateFixed()
      },
    },

    methods: {
      async updateFixed(this: LhAffixInstance) {
        // fixed 时量占位（保持文档位置），非 fixed 时量自身（避免反馈死锁）
        const selector = this.data.fixed ? '.lh-affix-placeholder' : '.lh-affix'
        const rect = await measureRect(this, selector)
        if (!rect) return
        const props = normalizePropsKeys(this.properties) as unknown as LhAffixProps
        const next = isAffixFixedState(
          { top: rect.top, bottom: rect.bottom },
          props,
          getWindowViewport().height,
        )
        if (next === this.data.fixed) return
        this.setData({
          fixed: next,
          classes: getAffixClasses(next),
          affixStyle: next ? getAffixStyle(props, { width: rect.width, height: rect.height }) : '',
          placeholderStyle: next ? getAffixPlaceholderStyle(rect.height) : '',
        })
        this.triggerEvent('change', { fixed: next })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAffixOptions())
}

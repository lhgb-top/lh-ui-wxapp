/**
 * lh-result —— 结果页
 *
 * 状态图标 + 标题 + 副标题 + 额外区（默认插槽），类名与默认图标全部走
 * share core 纯函数；图标以 iconfont 字形承载（MP 不支持 svg）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import { getResultClasses, getResultIcon, LH_RESULT_DEFAULTS } from './logic'
import type { LhResultProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

export function createLhResultOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      status: { type: String, value: LH_RESULT_DEFAULTS.status },
      icon: { type: String, value: LH_RESULT_DEFAULTS.icon },
      'icon-size': { type: Number, value: LH_RESULT_DEFAULTS.iconSize },
      title: { type: String, value: LH_RESULT_DEFAULTS.title },
      'sub-title': { type: String, value: LH_RESULT_DEFAULTS.subTitle },
    },

    data: {
      classes: [] as string[],
      iconName: '',
      iconStyle: '',
      // kebab 属性 wxml 不可直接引用，镜像到 data（AGENTS.md properties 键归一口径）
      subTitleText: '',
      hasSubTitle: false,
    },

    observers: {
      'status, icon, icon-size, sub-title': function (this: WxComponentInstance) {
        this.setData(buildResultView(this))
      },
    },

    lifetimes: {
      attached(this: WxComponentInstance) {
        this.setData(buildResultView(this))
      },
    },

    methods: {},
  }
}

function buildResultView(instance: WxComponentInstance) {
  const props = normalizePropsKeys(instance.properties) as unknown as LhResultProps
  return {
    classes: getResultClasses(props),
    iconName: getResultIcon(props),
    iconStyle: `font-size: ${props.iconSize}px;`,
    subTitleText: props.subTitle,
    hasSubTitle: !!props.subTitle,
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhResultOptions())
}

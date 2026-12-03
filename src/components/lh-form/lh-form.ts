/**
 * lh-form —— 表单
 *
 * 结构对齐 share styles/form：容器（标签位置 / 行内修饰），子节点为
 * lh-form-item（relations child）。页面经 selectComponent 拿到组件实例
 * 后调用 validate() / validateField() / resetFields()（onReady 之后）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getFormClasses,
  getFormFieldValueSafe,
  LH_FORM_DEFAULTS,
} from './logic'
import type { LhFormProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型（lh-form-item 暴露的下发 / 校验方法） */
interface LhFormItemNode extends WxComponentInstance {
  applyFormContext(context: {
    labelPosition: string
    labelStyle: string
    model: Record<string, unknown>
  }): void
  validateSelf(): Promise<string | undefined>
  resetSelf(): void
}

/** 组件实例（追加对外暴露的方法） */
interface LhFormInstance extends WxComponentInstance {
  broadcastFormContext(): void
  collectErrors(): Promise<Record<string, string>>
}

const ITEM_RELATION = '../lh-form-item/lh-form-item'

export function createLhFormOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      model: { type: Object, value: LH_FORM_DEFAULTS.model },
      rules: { type: Object, value: LH_FORM_DEFAULTS.rules },
      'label-position': { type: String, value: LH_FORM_DEFAULTS.labelPosition },
      'label-width': { type: null, value: LH_FORM_DEFAULTS.labelWidth },
      inline: { type: Boolean, value: LH_FORM_DEFAULTS.inline },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'label-position, label-width, inline, model': function (this: LhFormInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        this.setData({ classes: getFormClasses(props) })
        this.broadcastFormContext()
      },
    },

    lifetimes: {
      attached(this: LhFormInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        this.setData({ classes: getFormClasses(props) })
        this.broadcastFormContext()
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
        linked(this: LhFormInstance) {
          this.broadcastFormContext()
        },
        unlinked(this: LhFormInstance) {
          this.broadcastFormContext()
        },
      },
    },

    methods: {
      broadcastFormContext(this: LhFormInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        const items = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        items.forEach((item) =>
          item.applyFormContext({
            labelPosition: props.labelPosition,
            labelStyle: getFormLabelStyleTextSafe(props.labelWidth),
            model: props.model ?? {},
          }),
        )
      },
      /** 全量校验：任一字段失败即整体失败，错误聚合为 { prop: message } */
      async validate(this: LhFormInstance): Promise<boolean> {
        const errors = await this.collectErrors()
        return Object.keys(errors).length === 0
      },
      async validateField(this: LhFormInstance, prop: string): Promise<string | undefined> {
        const items = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        const item = items.find((node) => node.properties?.prop === prop)
        if (!item) return undefined
        return item.validateSelf()
      },
      resetFields(this: LhFormInstance) {
        const items = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        items.forEach((item) => item.resetSelf())
      },
      resetField(this: LhFormInstance, prop: string) {
        const items = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        const item = items.find((node) => node.properties?.prop === prop)
        item?.resetSelf()
      },
      async collectErrors(this: LhFormInstance): Promise<Record<string, string>> {
        const items = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        const errors: Record<string, string> = {}
        // 异步 validator 并发汇总，不短路（share 契约）
        await Promise.all(
          items.map(async (item) => {
            const message = await item.validateSelf()
            const prop = String(item.properties?.prop ?? '')
            if (message && prop) errors[prop] = message
          }),
        )
        return errors
      },
      getFieldValue(this: LhFormInstance, prop: string): unknown {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        return getFormFieldValueSafe(props.model ?? {}, prop)
      },
    },
  }
}

/** 标签宽度 style 数字转 px（logic import 隔离，避免循环） */
function getFormLabelStyleTextSafe(labelWidth: string | number | undefined): string {
  if (labelWidth === undefined || labelWidth === null || labelWidth === '') return ''
  const px = typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth
  return `width: ${px};`
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFormOptions())
}

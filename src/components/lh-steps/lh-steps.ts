/**
 * lh-steps —— 步骤条
 *
 * 结构对齐 share styles/steps：容器（horizontal / vertical 修饰），
 * 子节点为 lh-step（relations child）。状态 / lineLast 由容器计算下发；
 * 横向折行的行末项判定靠子项自度量上报（见 logic.ts 端内机制）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  getStepItemStatus,
  getStepsClasses,
  getStepsLineLast,
  LH_STEPS_DEFAULTS,
} from './logic'
import type { LhStepsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点实例句柄类型（lh-step 暴露的下发/上报方法） */
interface LhStepNode extends WxComponentInstance {
  applyStepState(state: {
    index: number
    status: string
    isLast: boolean
    clickable: boolean
    direction: string
    lineLast: boolean
  }): void
}

/** 组件实例（追加本组件自定义方法 + 偏移收集状态） */
interface LhStepsInstance extends WxComponentInstance {
  buildClasses(): string[]
  updateStepItems(): void
  applyLineLast(lineLasts: number[]): void
}

/** relations 选择器（相对本组件目录的子组件路径） */
const ITEM_RELATION = '../lh-step/lh-step'

export function createLhStepsOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      current: { type: Number, value: LH_STEPS_DEFAULTS.current },
      direction: { type: String, value: LH_STEPS_DEFAULTS.direction },
      clickable: { type: Boolean, value: LH_STEPS_DEFAULTS.clickable },
      status: { type: String, value: LH_STEPS_DEFAULTS.status },
    },

    data: {
      classes: [] as string[],
      // 项数量与已上报 offsetTop 收集（横向折行判定用）
      total: 0,
      offsetReports: {} as Record<number, number>,
    },

    observers: {
      'current, direction, clickable, status': function (this: LhStepsInstance) {
        this.setData({ classes: this.buildClasses() })
        this.updateStepItems()
      },
    },

    lifetimes: {
      attached(this: LhStepsInstance) {
        this.setData({ classes: this.buildClasses() })
        this.updateStepItems()
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
        linked(this: LhStepsInstance) {
          this.updateStepItems()
        },
        unlinked(this: LhStepsInstance) {
          this.updateStepItems()
        },
      },
    },

    methods: {
      buildClasses(this: LhStepsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        return getStepsClasses(props)
      },
      updateStepItems(this: LhStepsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhStepNode[]
        const vertical = props.direction === 'vertical'
        nodes.forEach((node, index) => {
          node.applyStepState({
            index,
            status: getStepItemStatus(index, props),
            isLast: index === nodes.length - 1,
            clickable: props.clickable,
            direction: props.direction,
            // 纵向行末项 = isLast；横向待度量上报后回填（见 applyLineLast）
            lineLast: vertical ? index === nodes.length - 1 : false,
          })
        })
        this.setData({ total: nodes.length, offsetReports: {} })
      },
      /** 子项自度量上报 offsetTop（横向折行判定输入） */
      reportStepOffset(this: LhStepsInstance, index: number, offset: number) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        if (props.direction === 'vertical') return
        const reports = { ...(this.data.offsetReports as Record<number, number>), [index]: offset }
        this.setData({ offsetReports: reports })
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhStepNode[]
        if (Object.keys(reports).length < nodes.length) return
        // 全部上报后计算行末序号并回传（序号对齐 nodes 顺序）
        const offsets = nodes.map((_, i) => reports[i])
        const lineLasts = getStepsLineLast(offsets)
        this.applyLineLast(lineLasts)
      },
      applyLineLast(this: LhStepsInstance, lineLasts: number[]) {
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhStepNode[]
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        nodes.forEach((node, index) => {
          node.applyStepState({
            index,
            status: getStepItemStatus(index, props),
            isLast: index === nodes.length - 1,
            clickable: props.clickable,
            direction: props.direction,
            lineLast: lineLasts.includes(index),
          })
        })
      },
      /** 可点击切换（由子项 tap 转发） */
      onStepSelect(this: LhStepsInstance, event: { currentTarget?: { dataset?: { index?: number } } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        const index = event.currentTarget?.dataset?.index
        if (!props.clickable || typeof index !== 'number') return
        this.triggerEvent('update:current', { value: index })
        this.triggerEvent('change', { current: index })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStepsOptions())
}

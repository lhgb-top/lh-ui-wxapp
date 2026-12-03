/**
 * lh-step —— 步骤条节点
 *
 * 结构对齐 share styles/steps：圆圈/图标（__head > __icon）+ 主体
 * （__main = __title + __description）；连接线由 CSS 伪元素绘制，
 * 行末项经 --line-last 摘除。可点击时 tap 经 parent relations 转发
 * 给容器触发 update:current / change。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  canMeasureStep,
  getStepAriaCurrent,
  getStepDisplayText,
  LH_STEP_DEFAULTS,
  LH_STEP_POSITION_DEFAULTS,
} from './logic'
import type { LhStepPosition, LhStepProps } from './logic'
import { getStepItemClasses } from '../lh-steps/logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（data 收敛出位置参数） */
interface LhStepInstance extends WxComponentInstance {
  data: Record<string, unknown> & { position: LhStepPosition }
  applyViewState(position: LhStepPosition): void
}

/** 父容器 relations 选择器 */
const PARENT_RELATION = '../lh-steps/lh-steps'

export function createLhStepOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      title: { type: String, value: LH_STEP_DEFAULTS.title },
      description: { type: String, value: LH_STEP_DEFAULTS.description },
      icon: { type: String, value: LH_STEP_DEFAULTS.icon },
    },

    data: {
      classes: [] as string[],
      displayText: '',
      index: -1,
      clickable: false,
      ariaCurrent: '',
      position: { ...LH_STEP_POSITION_DEFAULTS } as LhStepPosition,
    },

    observers: {
      'title, description, icon': function (this: LhStepInstance) {
        this.applyViewState(this.data.position)
      },
      position(this: LhStepInstance) {
        const position = this.data.position as LhStepPosition
        this.applyViewState(position)
      },
    },

    lifetimes: {
      attached(this: LhStepInstance) {
        this.applyViewState(this.data.position)
      },
      ready(this: LhStepInstance) {
        // 横向折行度量：量自身根节点 offsetTop 上报父容器（非小程序环境跳过）
        if (!canMeasureStep()) return
        const position = this.data.position as LhStepPosition
        if (position.direction === 'vertical' || position.index < 0) return
        try {
          const query = (this.createSelectorQuery() as unknown as WxSelectorQuery)
          query
            .select('.lh-steps__item')
            .boundingClientRect((rect) => {
              const r = rect as WxRect | null
              if (!r || typeof r.top !== 'number') return
              const nodes = this.getRelationNodes(PARENT_RELATION) as
                (WxComponentInstance & { reportStepOffset?: (i: number, o: number) => void })[]
              const parent = nodes[0]
              if (parent && typeof parent.reportStepOffset === 'function') {
                parent.reportStepOffset(position.index, r.top)
              }
            })
            .exec()
        } catch {
          // 度量失败静默降级（不挂 line-last）
        }
      },
    },

    relations: {
      [PARENT_RELATION]: {
        type: 'parent',
      },
    },

    methods: {
      /** 父容器经 relations 下发位置参数 */
      applyStepState(this: LhStepInstance, position: LhStepPosition) {
        this.setData({ position })
      },
      applyViewState(this: LhStepInstance, position: LhStepPosition) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepProps
        this.setData({
          classes: getStepItemClasses({
            status: position.status as 'wait' | 'process' | 'finish' | 'error',
            clickable: position.clickable,
            lineLast: position.lineLast,
          }),
          displayText: getStepDisplayText(position.index, position.status, props.icon),
          index: position.index,
          clickable: position.clickable,
          ariaCurrent: getStepAriaCurrent(position.status),
        })
      },
      /** 点击转发给父容器（可点击时） */
      onStepTap(this: LhStepInstance) {
        const position = this.data.position as LhStepPosition
        if (!position.clickable) return
        const nodes = this.getRelationNodes(PARENT_RELATION) as
          (WxComponentInstance & { onStepSelect?: (e: unknown) => void })[]
        const parent = nodes[0]
        if (parent && typeof parent.onStepSelect === 'function') {
          parent.onStepSelect({ currentTarget: { dataset: { index: position.index } } })
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStepOptions())
}

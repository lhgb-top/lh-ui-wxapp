/**
 * lh-pagination —— 分页
 *
 * 结构对齐 share styles/pagination：总条数 + 前后翻页（view 自绘）+
 * 页码区间 / 简洁模式文本 + 条数切换（内置 picker selector 模式）+
 * 跳页输入（草稿 + confirm/blur 提交）。current 为受控 prop，
 * 变化经 update:current 事件回传。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildPaginationRangeView,
  clampPaginationPage,
  formatPaginationSize,
  formatPaginationTotal,
  getPaginationClasses,
  getPaginationPageCount,
  getPaginationSizeIndex,
  LH_PAGINATION_DEFAULTS,
} from './logic'
import type { LhPaginationProps } from './logic'
import type { LhPaginationRangeItemView } from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { onLhLocaleChange } from '../../utils/locale'

/** 组件实例（追加本组件自定义方法） */
interface LhPaginationInstance extends WxComponentInstance {
  localeUnsubscribe: (() => void) | undefined
  buildViewState(props: LhPaginationProps): Record<string, unknown>
  go(page: number): void
}

export function createLhPaginationOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      total: { type: Number, value: LH_PAGINATION_DEFAULTS.total },
      'page-size': { type: Number, value: LH_PAGINATION_DEFAULTS.pageSize },
      current: { type: Number, value: LH_PAGINATION_DEFAULTS.current },
      'page-sizes': { type: Array, value: LH_PAGINATION_DEFAULTS.pageSizes },
      'show-total': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showTotal },
      'show-size-changer': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showSizeChanger },
      'show-jumper': { type: Boolean, value: LH_PAGINATION_DEFAULTS.showJumper },
      simple: { type: Boolean, value: LH_PAGINATION_DEFAULTS.simple },
      disabled: { type: Boolean, value: LH_PAGINATION_DEFAULTS.disabled },
    },

    data: {
      classes: [] as string[],
      innerCurrent: 1,
      innerPageSize: LH_PAGINATION_DEFAULTS.pageSize,
      pageCount: 1,
      range: [] as LhPaginationRangeItemView[],
      sizeIndex: -1,
      sizeText: '',
      totalText: '',
      jumpDisplay: '',
      isPrevDisabled: true,
      isNextDisabled: true,
    },

    observers: {
      'total, page-size, current, page-sizes, simple, disabled': function (
        this: LhPaginationInstance,
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        this.setData(this.buildViewState(props))
      },
    },

    lifetimes: {
      attached(this: LhPaginationInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        this.setData(this.buildViewState(props))
        // locale 变更 → 文案重算（订阅一次，detached 退订；见 utils/locale.ts）
        this.localeUnsubscribe = onLhLocaleChange(() => {
          const current = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
          this.setData(this.buildViewState(current))
        })
      },
      detached(this: LhPaginationInstance) {
        this.localeUnsubscribe?.()
        this.localeUnsubscribe = undefined
      },
    },

    methods: {
      buildViewState(props: LhPaginationProps) {
        const pageCount = getPaginationPageCount(props)
        const innerCurrent = clampPaginationPage(props.current, props)
        const viewProps = { ...props, current: innerCurrent }
        return {
          classes: getPaginationClasses(props),
          innerCurrent,
          innerPageSize: props.pageSize,
          pageCount,
          range: buildPaginationRangeView(viewProps),
          sizeIndex: getPaginationSizeIndex(props),
          sizeText: formatPaginationSize(props.pageSize),
          totalText: formatPaginationTotal(props.total),
          isPrevDisabled: props.disabled || innerCurrent <= 1,
          isNextDisabled: props.disabled || innerCurrent >= pageCount,
        }
      },
      /** 跳转到指定页（前后翻页 / 页码 / 跳页统一入口） */
      go(this: LhPaginationInstance, page: number) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        if (props.disabled) return
        const target = clampPaginationPage(page, props)
        if (target === this.data.innerCurrent) return
        this.setData({ ...this.buildViewState({ ...props, current: target }) })
        this.triggerEvent('update:current', { value: target })
        this.triggerEvent('change', { current: target, pageSize: props.pageSize })
      },
      onPrev(this: LhPaginationInstance) {
        this.go(Number(this.data.innerCurrent) - 1)
      },
      onNext(this: LhPaginationInstance) {
        this.go(Number(this.data.innerCurrent) + 1)
      },
      onPageClick(this: LhPaginationInstance, event: { currentTarget?: { dataset?: { page?: number } } }) {
        const page = event.currentTarget?.dataset?.page
        if (typeof page === 'number') this.go(page)
      },
      /** 条数切换：picker selector 模式，detail.value 为选项下标 */
      onSizeChange(this: LhPaginationInstance, event: { detail?: { value?: number } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPaginationProps
        const index = event.detail?.value
        if (typeof index !== 'number') return
        const size = props.pageSizes[index]
        if (!Number.isInteger(size) || size === props.pageSize) return
        const next = { ...props, pageSize: size }
        // 条数变化后当前页可能超界，先钳制再回传
        const clampedCurrent = clampPaginationPage(props.current, next)
        this.setData(this.buildViewState({ ...next, current: clampedCurrent }))
        this.triggerEvent('update:page-size', { value: size })
        this.triggerEvent('size-change', { pageSize: size })
        if (clampedCurrent !== props.current) {
          this.triggerEvent('update:current', { value: clampedCurrent })
          this.triggerEvent('change', { current: clampedCurrent, pageSize: size })
        }
      },
      /** 跳页输入中：仅同步草稿不提交 */
      onJumpInput(this: LhPaginationInstance, event: { detail?: { value?: string } }) {
        const value = event.detail?.value ?? ''
        this.setData({ jumpDisplay: value })
      },
      /** 提交跳页（confirm / blur 统一入口）：空串或非法数字不跳页 */
      onJump(this: LhPaginationInstance) {
        const raw = String(this.data.jumpDisplay ?? '').trim()
        this.setData({ jumpDisplay: '' })
        if (raw === '') return
        const page = Number(raw)
        if (Number.isNaN(page)) return
        this.go(page)
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPaginationOptions())
}

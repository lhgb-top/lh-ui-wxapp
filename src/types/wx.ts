/**
 * 微信小程序 Component 构造器最小类型声明
 *
 * 本仓是原生小程序仓，不引入任何第三方框架或小程序类型包（零依赖约束），
 * 只声明本仓组件实际用到的 Component options 子集。
 * `Component` 是小程序运行时的全局函数，d.ts 里 declare 即可，
 * tsc 编译期不需要真实实现。
 */

/** properties 单项声明 */
export interface WxPropertyOption {
  type?: StringConstructor | NumberConstructor | BooleanConstructor | ObjectConstructor | ArrayConstructor | null
  value?: unknown
  optionalTypes?: string[]
}

/** 事件回调参数 */
export interface WxEventDetail {
  /** 事件来源（button 的 open-type 能力回调用得上） */
  source?: string
}

export interface WxBaseEvent<T = Record<string, unknown>> {
  type: string
  detail?: T & WxEventDetail
  target?: { dataset?: Record<string, unknown> }
  currentTarget?: { dataset?: Record<string, unknown> }
}

/** 组件实例 this 上可用的部分接口（用到的才声明） */
export interface WxComponentInstance {
  data: Record<string, unknown>
  properties: Record<string, unknown>
  setData(data: Record<string, unknown>, callback?: () => void): void
  triggerEvent(name: string, detail?: Record<string, unknown>, options?: Record<string, unknown>): void
  createSelectorQuery(): unknown
  /** relations 声明的关联节点（父/子组件实例句柄，仅声明实际用到的形态） */
  getRelationNodes(selector: string): WxComponentInstance[]
}

/**
 * 组件方法 / observers / 生命周期的统一函数类型。
 *
 * 故意宽松（this: any、...args: any[]）：各组件方法的 this 与事件参数形态各异
 * （如 this 上挂 buildViewState、事件 detail 结构），严格签名会让对象字面量赋值
 * 大面积失败。各组件函数内部自行标注 this 与参数类型，由业务层保证正确性。
 */
export type WxMethod = (this: any, ...args: any[]) => unknown

/** Component options 子集（本仓实际使用的字段） */
export interface WxComponentOptions {
  behaviors?: string[]
  properties?: Record<string, WxPropertyOption>
  data?: Record<string, unknown>
  observers?: Record<string, WxMethod>
  methods?: Record<string, WxMethod>
  lifetimes?: {
    attached?: WxMethod
    ready?: WxMethod
    detached?: WxMethod
  }
  options?: {
    multipleSlots?: boolean
    addGlobalClass?: boolean
    styleIsolation?: 'shared' | 'isolated' | 'apply-shared'
  }
  externalClasses?: string[]
  relations?: Record<string, unknown>
}


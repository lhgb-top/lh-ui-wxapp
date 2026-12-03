/**
 * lh-action-sheet 组件类型（消费 share core/action-sheet 的契约语义）
 *
 * 移动端底部动作菜单：列表型 items（相邻同 group 划分一组、禁用、危险色、
 * 二级说明），显隐受控（model-value，同 dialog 口径）；遮罩与弹层栈由
 * 本端 overlay 体系承载（同 dialog 的 catchtouchmove 滚动锁口径）。
 * cancel-text 缺省走 share locales（actionSheet.cancel，未命中回退「取消」）。
 */
/** 单个动作项（与 share LhActionSheetItem 同构） */
export interface LhActionSheetItem {
  /** 展示名称 */
  name: string
  /** 二级说明（次行灰字） */
  subname?: string
  /** 禁用该项（置灰不可点） */
  disabled?: boolean
  /** 文字色（'danger' 危险色约定，或字面量色值内联落到文案节点） */
  color?: string
  /** 分组 key：同 key 相邻划分为一组（组间分隔线；不传为默认组） */
  group?: string
}

/** ActionSheet Props（与 plus / uniapp 同构；wxapp props 可选即未传） */
export interface LhActionSheetProps {
  /** 显隐（受控） */
  modelValue?: boolean | null
  /** 动作项列表 */
  items?: LhActionSheetItem[]
  /** 顶部标题 */
  title?: string
  /** 取消按钮文案（空串隐藏；null = 未传走 locales 兜底「取消」） */
  cancelText?: string | null
  /** 点遮罩关闭（默认 true） */
  closeOnClickMask?: boolean
  /** 底部安全区留白（默认 true） */
  safeAreaInsetBottom?: boolean
}

/** 默认值（properties 与单测的对齐基准，与 share LH_ACTION_SHEET_DEFAULTS 同值） */
export const LH_ACTION_SHEET_DEFAULTS: Required<
  Pick<
    LhActionSheetProps,
    'modelValue' | 'items' | 'title' | 'closeOnClickMask' | 'safeAreaInsetBottom'
  >
> & { cancelText: string | null } = {
  modelValue: false,
  items: [],
  title: '',
  cancelText: null,
  closeOnClickMask: true,
  safeAreaInsetBottom: true,
}

/** 取消按钮文案兜底（locales 未命中时保持中文渲染） */
export const LH_ACTION_SHEET_CANCEL_FALLBACK = '取消'

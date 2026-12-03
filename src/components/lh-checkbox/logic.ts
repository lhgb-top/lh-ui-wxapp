/**
 * lh-checkbox 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Checkbox props 对齐：value（选中值）/ label / disabled /
 * checked（受控，由 checkbox-group 维护时透传）/ indeterminate / size。
 * share 的 isCheckboxChecked / toggleCheckboxValue 是选中态计算真源。
 *
 * 【group 模式（M-w13 升级）】与 lh-checkbox-group 经微信原生 relations 关联：
 * 子项点击回调组 toggle，组经 _syncGroupState 下发选中集合 / 组级禁用 / 尺寸；
 * 未放进 lh-checkbox-group 时保持「单项受控」用法（行为完全不变）。
 */
import { isCheckboxChecked, toggleCheckboxValue } from '@lh-ui/share/lib/core/checkbox/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'

export interface LhCheckboxProps {
  /** 该项的值（checkbox-group 模式下 collect 到组 values） */
  value: unknown
  label: string
  disabled: boolean
  /** 受控选中态（单项使用时由使用方维护；组模式由组下发） */
  checked: boolean
  /** 半选态（share styles 的 --indeterminate 修饰类，全选框场景） */
  indeterminate: boolean
  /** 尺寸（组模式由组统一下发，覆盖自身声明） */
  size: LhComponentSize
}

export const LH_CHECKBOX_DEFAULTS: LhCheckboxProps = {
  value: undefined,
  label: '',
  disabled: false,
  checked: false,
  indeterminate: false,
  size: 'medium',
}

/** 判断某值是否在已选集合内（group 模式由组计算后下发 checked） */
export function isValueChecked(values: unknown[], value: unknown): boolean {
  return isCheckboxChecked(values, value)
}

/** 切换已选集合（返回新数组，不可变） */
export function toggleValues(values: unknown[], value: unknown, checked: boolean): unknown[] {
  return toggleCheckboxValue(values, value, checked)
}

/** checkbox class 列表（--indeterminate 优先于 --checked，share 样式同序；尺寸修饰类仅非 medium 输出） */
export function getCheckboxClasses(props: LhCheckboxProps): string[] {
  return [
    'lh-checkbox',
    props.size === 'small' && 'lh-checkbox--small',
    props.size === 'large' && 'lh-checkbox--large',
    props.indeterminate && 'lh-checkbox--indeterminate',
    props.checked && 'lh-checkbox--checked',
    props.disabled && 'lh-checkbox--disabled',
  ].filter(Boolean) as string[]
}

/**
 * checkbox 的 aria 属性包（share core 无 checkbox 专属 aria，端侧轻量纯函数）
 *
 * 语义按 APG：role="checkbox" + aria-checked + aria-disabled；
 * 可达名称优先取 props.label（模板内联可见文字兜底）。
 * 【登记】WXML 无法条件渲染属性：label 为空串时 aria-label 以空值落图，
 * 空值下读屏回退内联文字的表现以微信开发者工具实测为准（同 alipay 端登记）。
 *
 * 调用方传「生效后的 props」（组模式须先过 effectiveDisabled / currentChecked，
 * 与 buildViewState 同源），保证组级禁用 / 组集合选中态同步反映到 aria。
 */
export interface LhCheckboxAria {
  role: string
  checked: boolean
  disabled: boolean
  label: string
}

export function getCheckboxAria(
  props: Pick<LhCheckboxProps, 'label' | 'disabled' | 'checked'>,
): LhCheckboxAria {
  return { role: 'checkbox', checked: props.checked, disabled: props.disabled, label: props.label }
}

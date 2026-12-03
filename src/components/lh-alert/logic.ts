/**
 * lh-alert 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Alert props 对齐：type / title / closable /
 * showIcon / plain / closeLabel；事件 close。share 的 getAlertClassNames 是
 * 类名计算真源，getAlertRole / getAlertIconName 是无障碍语义与图标映射真源。
 *
 * 【端内差异】uniapp 的 title / close 具名插槽在本端以默认插槽承载描述、
 * 以 title prop 承载标题（小程序无法探测插槽是否填入，见 lh-empty 端内差异）；
 * aria-label 在小程序 view 上支持度未实测确认，closeLabel 仅作为关闭节点的
 * aria-label 透传，无可见文案。
 */
import {
  getAlertClassNames,
  getAlertIconName,
  getAlertRole,
} from '@lh-ui/share/lib/core/alert/logic'
import type { LhAlertType } from '@lh-ui/share/lib/core/alert/types'

/** alert 组件的属性 */
export interface LhAlertProps {
  /** 语义类型 */
  type: LhAlertType
  /** 标题（与描述同行级展示，存在时追加 --with-title 修饰） */
  title: string
  /** 可关闭（渲染关闭节点，点击触发 close 事件并内置隐藏） */
  closable: boolean
  /** 展示语义图标 */
  showIcon: boolean
  /** 朴素风格（plain 修饰） */
  plain: boolean
  /** 关闭节点的 aria-label（无障碍文案） */
  closeLabel: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_ALERT_DEFAULTS: LhAlertProps = {
  type: 'info',
  title: '',
  closable: false,
  showIcon: false,
  plain: false,
  closeLabel: '',
}

/** 计算 class 列表 */
export function getAlertClasses(props: LhAlertProps): string[] {
  return getAlertClassNames({
    type: props.type,
    closable: props.closable,
    showIcon: props.showIcon,
    plain: props.plain,
    withTitle: Boolean(props.title),
  })
}

/** 无障碍角色（warning/danger → alert，info/success → status） */
export function getAlertRoleName(props: LhAlertProps): string {
  return getAlertRole(props.type)
}

/** 语义图标名（info / check / warning / error，消费 LhIcon 图标集） */
export function getAlertIcon(props: LhAlertProps): string {
  return getAlertIconName(props.type)
}

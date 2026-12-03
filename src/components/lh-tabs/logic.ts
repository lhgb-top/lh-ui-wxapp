/**
 * lh-tabs 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tabs props 对齐：modelValue（受控）/ type /
 * closable / addable / tabPosition。事件 update:model-value / tab-change /
 * tab-remove / tab-add。share 的 getTabsClassNames / resolveActiveName /
 * getNextActiveName / getNameAfterRemove 是真源。
 *
 * 【端内机制】uniapp 从默认插槽 vnode 下钻收集页签记录；小程序模板无法
 * 探测插槽内容，本端用 relations（type: 'child'）由 lh-tab-pane 注册
 * 自身的 name / label / disabled，容器汇总成 records（同 timeline 范式）。
 * 活跃页经 resolveActiveName 推导（modelValue 未命中记录时取首个可用项）。
 *
 * 【端内差异】键盘导航（roving tabindex）不接入（无键盘事件）；plus 的
 * lazy / before-leave / editable / border-card 不提供（与 uniapp 移植
 * 决策一致）。
 */
import {
  getTabAria,
  getTabsClassNames,
  resolveActiveName,
} from '@lh-ui/share/lib/core/tabs/logic'
import type {
  LhTabRecord,
  LhTabsPosition,
  LhTabsType,
} from '@lh-ui/share/lib/core/tabs/types'

/** tabs 组件的属性 */
export interface LhTabsProps {
  /** 活跃页签名（受控；变化经 update:model-value 事件回传） */
  modelValue: string
  /** 风格（line 下划线 / card 卡片） */
  type: LhTabsType
  /** 页签可关闭 */
  closable: boolean
  /** 可新增 */
  addable: boolean
  /** 页签头位置 */
  tabPosition: LhTabsPosition
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_TABS_DEFAULTS: LhTabsProps = {
  modelValue: '',
  type: 'line',
  closable: false,
  addable: false,
  tabPosition: 'top',
}

/** 页签记录（share 类型再导出，供组件层消费） */
export type { LhTabRecord } from '@lh-ui/share/lib/core/tabs/types'

/** 容器 class 列表（share 真源） */
export function getTabsClasses(props: LhTabsProps): string[] {
  return getTabsClassNames({ type: props.type, position: props.tabPosition })
}

/** 活跃页名推导（share 真源；未命中取首个可用项） */
export function resolveTabsActiveName(
  records: LhTabRecord[],
  modelValue: string,
): string {
  return resolveActiveName(records, modelValue || undefined) ?? ''
}

/** 页签头项 class 列表 */
export function getTabHeadClasses(active: boolean, disabled: boolean): string[] {
  const classes = ['lh-tabs__tab']
  if (active) classes.push('lh-tabs__tab--active')
  if (disabled) classes.push('lh-tabs__tab--disabled')
  return classes
}

/**
 * 页签头项的 aria 属性包（share getTabAria 真源展平）
 *
 * role="tab" + aria-selected（激活态）+ aria-disabled（禁用态）；
 * aria-controls / 页签元素 id 需面板 id 联动，端内面板由插槽容器
 * 常驻渲染（无 per-pane id 通路），不落图（同 uniapp MP 口径）。
 * WXML 无法展开属性包，展平为 role / selected / disabled 三字段。
 */
export interface LhTabHeadAria {
  role: string
  selected: boolean
  disabled: boolean
}

export function getTabHeadAria(active: boolean, disabled: boolean): LhTabHeadAria {
  const aria = getTabAria({ active, disabled })
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'tab',
    selected: aria['aria-selected'] === true,
    disabled: aria['aria-disabled'] === true,
  }
}

/**
 * 页签头 aria 映射（与 headClasses 同源维护：collectTabRecords /
 * buildHeadClasses / onTabTap 三处同步重建，模板按 item.name 取值）
 */
export function buildHeadAriaMap(
  records: LhTabRecord[],
  active: string,
): Record<string, LhTabHeadAria> {
  const headArias: Record<string, LhTabHeadAria> = {}
  records.forEach((record) => {
    headArias[record.name] = getTabHeadAria(record.name === active, record.disabled)
  })
  return headArias
}

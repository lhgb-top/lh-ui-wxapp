/**
 * lh-tab-pane 组件逻辑胶水
 *
 * 【契约】与 plus / uniapp 的 Tab-pane props 对齐：name（必填）/ label /
 * disabled。面板常驻渲染、由容器下发的 active 控制显隐（hidden 属性）。
 */
/** tab-pane 组件的属性 */
export interface LhTabPaneProps {
  /** 页签名（唯一标识，与 modelValue 匹配） */
  name: string
  /** 页签头文案 */
  label: string
  /** 禁用（头部项不可点击） */
  disabled: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_TAB_PANE_DEFAULTS: LhTabPaneProps = {
  name: '',
  label: '',
  disabled: false,
}

/**
 * lh-ui · docsui：组件文档数据契约
 *
 * 文档区不再整块走 md 表格（移动端窄屏表格体验差），拆为两部分：
 *   introMd   说明 + 基础用法 + 变体章节（md 源 → lhMdToHtml → rich-text）
 *   props/events/slots   API 数据 → wxml 卡片列表（partials/api-doc.wxml，流式自适应）
 *
 * 全部文案字段为多语言映射（LhLocaleText：语言码 → 文案），
 * 由 docs/i18n-doc.ts 的解析器按当前语言取值（缺译回落 zh-CN）。
 * name / meta 是代码标识不进翻译。九语言段由 check-lh-ui 校验齐全。
 */

import type { LhLocaleMessages } from './i18n-doc'

/** 文案字段：语言码 → 该语言文案（九语言键齐全，见 i18n-doc 的 LH_DOC_LOCALES） */
export type LhLocaleText = LhLocaleMessages

export interface LhApiRow {
  /** Props 属性名 / Events 事件名 / Slots 插槽名（代码标识，不翻译） */
  name: string
  /** Props 类型 / Events 回调参数 / Slots 留空（展示为右侧小徽标） */
  meta: string
  /** 说明（多语言） */
  desc: LhLocaleText
}

export interface LhDocData {
  /** 文档正文 md（不含 API 表格段落）：语言 → md 源 */
  introMd: LhLocaleText
  props: LhApiRow[]
  events: LhApiRow[]
  slots: LhApiRow[]
  /** 示例区文案：WXML 绑定键 → 各语言文案（页面经 lhDocLabels 写入 data.dl） */
  demo?: Record<string, LhLocaleText>
}

/** 解析后的 API 条目（desc 已按当前语言取值为字符串，供 api-doc.wxml 直接渲染） */
export interface LhResolvedApiRow {
  name: string
  meta: string
  desc: string
}

/** 解析后的文档数据（页面 data.doc / api-doc.wxml 的契约） */
export interface LhResolvedDoc {
  props: LhResolvedApiRow[]
  events: LhResolvedApiRow[]
  slots: LhResolvedApiRow[]
}

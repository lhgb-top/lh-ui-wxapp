/**
 * Track C：小程序端 a11y 补齐统一断言
 *
 * 本文件集中校验 Track C 批次为交互组件补齐的无障碍属性落图。断言
 * 分两类：
 * - logic 层展平函数：share core 已有 get*Aria 真源的组件
 *   （autocomplete / breadcrumb-item / calendar / form-item / input /
 *   mentions / upload），断言其端侧包装按真源展平
 * - 端侧轻量口径组件（backtop / color-picker / input-tag / transfer /
 *   tree-select / virtual-list，share core 无对应模块），按 uniapp 端
 *   同构口径断言
 *
 * 另含 Component 层挂载断言（复用 action-sheet.spec.ts 的 FakeInstance
 * 口径）：attached 后 data 内的 aria 字段即 wxml 绑定产物。
 */
import { describe, expect, it } from 'vitest'

import {
  getAutocompleteListboxAriaAttrs,
  getAutocompleteOptionAriaAttrs,
  getAutocompleteTriggerAriaAttrs,
} from '../src/components/lh-autocomplete/logic'
import { getBackTopAriaLabel } from '../src/components/lh-backtop/logic'
import { getBreadcrumbItemAriaCurrent } from '../src/components/lh-breadcrumb-item/logic'
import {
  getCalendarCellAriaAttrs,
  getCalendarNextMonthLabel,
  getCalendarPrevMonthLabel,
} from '../src/components/lh-calendar/logic'
import {
  getColorPickerAriaLabel,
  getColorPickerAlphaAriaLabel,
  getColorPickerHueAriaLabel,
  getColorPickerTriggerAria,
} from '../src/components/lh-color-picker/logic'
import {
  getFormItemAriaAttrs,
  getFormItemErrorId,
} from '../src/components/lh-form-item/logic'
import { getInputControlAriaAttrs } from '../src/components/lh-input/logic'
import {
  getInputTagAriaLabel,
  getInputTagRemoveAriaLabel,
} from '../src/components/lh-input-tag/logic'
import { getMentionsTriggerAriaAttrs } from '../src/components/lh-mentions/logic'
import {
  buildTransferItemCells,
  getTransferListboxAriaAttrs,
  getTransferMoveButtonAria,
} from '../src/components/lh-transfer/logic'
import {
  getTreeSelectTriggerAriaAttrs,
  getTreeSelectTriggerLabel,
} from '../src/components/lh-tree-select/logic'
import {
  getUploadFileAriaAttrs,
  getUploadFileStatusId,
  getUploadListLabel,
  getUploadRemoveLabel,
  getUploadTriggerAriaAttrs,
} from '../src/components/lh-upload/logic'
import {
  buildVirtualListView,
  getVirtualListAriaAttrs,
  LH_VIRTUAL_LIST_DEFAULTS,
} from '../src/components/lh-virtual-list/logic'
import { createLhInputOptions } from '../src/components/lh-input/lh-input'
import { createLhBreadcrumbItemOptions } from '../src/components/lh-breadcrumb-item/lh-breadcrumb-item'
import type { WxComponentOptions, WxComponentInstance } from '../src/types/wx'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'

/** 模拟组件实例（行为对齐 action-sheet.spec.ts 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  data: Record<string, unknown>
}

/** 挂载组件：properties 默认值注入 → 方法绑定 → attached */
function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent() {},
    getRelationNodes() {
      return []
    },
    createSelectorQuery() {
      return null
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

describe('lh-autocomplete a11y', () => {
  it('触发器 combobox 语义：role / aria-expanded / aria-haspopup / aria-controls（share getAutocompleteTriggerAria 真源）', () => {
    const closed = getAutocompleteTriggerAriaAttrs(false)
    expect(closed.role).toBe('combobox')
    expect(closed.expanded).toBe(false)
    expect(closed.haspopup).toBe('listbox')
    expect(closed.controls).toBe('')
    const opened = getAutocompleteTriggerAriaAttrs(true, 'lh-autocomplete-panel-1')
    expect(opened.expanded).toBe(true)
    expect(opened.controls).toBe('lh-autocomplete-panel-1')
    expect(opened.haspopup).toBe('listbox')
  })

  it('列表盒 + 选项语义：role=listbox，选项 aria-selected / aria-disabled', () => {
    expect(getAutocompleteListboxAriaAttrs().role).toBe('listbox')
    const option: LhAutocompleteOption = { label: '苹果', value: 'apple' }
    const selected = getAutocompleteOptionAriaAttrs(option, true, 0)
    expect(selected.role).toBe('option')
    expect(selected.selected).toBe(true)
    expect(selected.disabled).toBe(false)
    const disabled = getAutocompleteOptionAriaAttrs(
      { label: '香蕉', value: 'banana', disabled: true },
      false,
      1,
    )
    expect(disabled.selected).toBe(false)
    expect(disabled.disabled).toBe(true)
  })
})

describe('lh-mentions a11y', () => {
  it('文本控件升级为 combobox：aria-expanded / aria-haspopup=listbox / aria-controls（share getMentionsTriggerAria 真源）', () => {
    const closed = getMentionsTriggerAriaAttrs(false)
    expect(closed.role).toBe('combobox')
    expect(closed.expanded).toBe(false)
    expect(closed.haspopup).toBe('listbox')
    expect(closed.controls).toBe('')
    const opened = getMentionsTriggerAriaAttrs(true, 'lh-mentions-panel-2')
    expect(opened.expanded).toBe(true)
    expect(opened.controls).toBe('lh-mentions-panel-2')
  })
})

describe('lh-breadcrumb-item a11y', () => {
  it('末项 aria-current=page（share getBreadcrumbItemAria 真源）', () => {
    expect(getBreadcrumbItemAriaCurrent(true)).toBe('page')
    expect(getBreadcrumbItemAriaCurrent(false)).toBe('')
  })

  it('挂载后末项 ariaCurrent 落图到 data（wxml 绑定产物）', () => {
    const inst = mount(createLhBreadcrumbItemOptions())
    expect(inst.data.ariaCurrent).toBe('page')
    // 非末项：applyBreadcrumbPosition 模拟父容器下发
    ;(inst as unknown as { applyBreadcrumbPosition(p: unknown): void }).applyBreadcrumbPosition({
      index: 0,
      isLast: false,
      isHidden: false,
      ellipsisBefore: false,
      separator: '/',
    })
    expect(inst.data.ariaCurrent).toBe('')
  })
})

describe('lh-calendar a11y', () => {
  it('日期格 aria：选中 aria-current=date，禁用 aria-disabled（share getCalendarCellAria 真源）', () => {
    const date = new Date(2026, 10, 26)
    const selected = getCalendarCellAriaAttrs({ date, selected: true })
    expect(selected.current).toBe('date')
    expect(selected.disabled).toBe(false)
    const plain = getCalendarCellAriaAttrs({ date, selected: false })
    expect(plain.current).toBe('')
  })

  it('range 约束外日期落 aria-disabled', () => {
    const out = getCalendarCellAriaAttrs({
      date: new Date(2026, 0, 1),
      selected: false,
      range: [new Date(2026, 10, 1), new Date(2026, 10, 30)],
    })
    expect(out.disabled).toBe(true)
  })

  it('翻页按钮可达名称（share locales ariaLabels.previousMonth / nextMonth 真源）', () => {
    expect(getCalendarPrevMonthLabel()).toBe('上一月')
    expect(getCalendarNextMonthLabel()).toBe('下一月')
  })
})

describe('lh-form-item a11y', () => {
  it('校验失败：aria-invalid + aria-describedby 关联错误文案（share getFormFieldAria 真源）', () => {
    const aria = getFormItemAriaAttrs('username', '请输入用户名', true)
    expect(aria.invalid).toBe(true)
    expect(aria.describedby).toBe('lh-form-error-username')
    expect(aria.required).toBe(true)
  })

  it('无错误不引用空提示元素；必填落 aria-required', () => {
    const aria = getFormItemAriaAttrs('username', '', true)
    expect(aria.invalid).toBe(false)
    expect(aria.describedby).toBe('')
    expect(aria.required).toBe(true)
  })

  it('错误文案元素 id（share getFormFieldErrorId 真源）', () => {
    expect(getFormItemErrorId('username')).toBe('lh-form-error-username')
  })
})

describe('lh-input a11y', () => {
  it('无可见 label 时以 placeholder 提供可达名称（share getInputAria 真源）', () => {
    const aria = getInputControlAriaAttrs({ label: '', placeholder: '请输入' }, false, 'lh-input-count-1')
    expect(aria.label).toBe('请输入')
    expect(aria.describedby).toBe('')
  })

  it('有可见 label 时不输出 aria-label（由原生 label 承载）；字数统计走 aria-describedby', () => {
    const withLabel = getInputControlAriaAttrs(
      { label: '姓名', placeholder: '请输入' },
      false,
      'lh-input-count-1',
    )
    expect(withLabel.label).toBe('')
    const withLimit = getInputControlAriaAttrs(
      { label: '', placeholder: '请输入' },
      true,
      'lh-input-count-1',
    )
    expect(withLimit.describedby).toBe('lh-input-count-1')
  })

  it('挂载后 data 落图：countId + aria-label + aria-describedby（wxml 绑定产物）', () => {
    const inst = mount(createLhInputOptions(), { placeholder: '搜索关键词' })
    expect(String(inst.data.countId)).toMatch(/^lh-input-count-\d+$/)
    expect(inst.data.ariaLabel).toBe('搜索关键词')
    expect(inst.data.ariaDescribedby).toBe('')
  })
})

describe('lh-backtop a11y', () => {
  it('容器可达名称（share locales backtop.label 真源，兜底「返回顶部」）', () => {
    expect(getBackTopAriaLabel()).toBe('返回顶部')
  })
})

describe('lh-input-tag a11y', () => {
  it('输入框 / 删除按钮可达名称（share locales inputTag.label + ariaLabels.removeTag）', () => {
    expect(getInputTagAriaLabel()).toBe('标签输入')
    expect(getInputTagRemoveAriaLabel()).toBe('移除标签')
  })
})

describe('lh-transfer a11y', () => {
  it('列表面板语义：role=listbox + aria-multiselectable（端侧口径对齐 uniapp）', () => {
    const listbox = getTransferListboxAriaAttrs()
    expect(listbox.role).toBe('listbox')
    expect(listbox.multiselectable).toBe(true)
  })

  it('列表项语义：role=option + aria-selected + aria-disabled（含整体禁用）', () => {
    const cells = buildTransferItemCells(
      [
        { key: '1', label: 'A' },
        { key: '2', label: 'B', disabled: true },
      ],
      ['1'],
      true,
    )
    expect(cells[0].ariaRole).toBe('option')
    expect(cells[0].ariaSelected).toBe(true)
    expect(cells[0].ariaDisabled).toBe(true)
    expect(cells[1].ariaSelected).toBe(false)
    expect(cells[1].ariaDisabled).toBe(true)
  })

  it('移动按钮：role=button + aria-label（share locales transfer.moveRight / moveLeft）+ aria-disabled', () => {
    const enabled = getTransferMoveButtonAria('left-to-right', false)
    expect(enabled.role).toBe('button')
    expect(enabled.label).toBe('移到右侧')
    expect(enabled.disabled).toBe(false)
    const left = getTransferMoveButtonAria('right-to-left', true)
    expect(left.label).toBe('移到左侧')
    expect(left.disabled).toBe(true)
  })
})

describe('lh-tree-select a11y', () => {
  it('触发器 combobox + tree 弹层语义 + 可达名称（端侧口径对齐 uniapp）', () => {
    const closed = getTreeSelectTriggerAriaAttrs(false)
    expect(closed.role).toBe('combobox')
    expect(closed.expanded).toBe(false)
    expect(closed.haspopup).toBe('tree')
    expect(closed.controls).toBe('')
    const opened = getTreeSelectTriggerAriaAttrs(true, 'lh-tree-select-panel-1')
    expect(opened.expanded).toBe(true)
    expect(opened.controls).toBe('lh-tree-select-panel-1')
    expect(getTreeSelectTriggerLabel()).toBe('树选择')
  })
})

describe('lh-upload a11y', () => {
  it('触发区语义：role=button + aria-disabled（share getUploadDropzoneAria 真源）', () => {
    const enabled = getUploadTriggerAriaAttrs(false)
    expect(enabled.role).toBe('button')
    expect(enabled.disabled).toBe(false)
    const disabled = getUploadTriggerAriaAttrs(true)
    expect(disabled.disabled).toBe(true)
  })

  it('文件项 aria-describedby 关联状态描述元素（share getUploadFileAria 真源）', () => {
    const statusId = getUploadFileStatusId('u1')
    expect(statusId).toBe('lh-upload-status-u1')
    const aria = getUploadFileAriaAttrs(statusId)
    expect(aria.describedby).toBe('lh-upload-status-u1')
  })

  it('列表 / 移除按钮可达名称（share locales upload 真源）', () => {
    expect(getUploadListLabel()).toBe('文件列表')
    expect(getUploadRemoveLabel()).toBe('移除')
  })
})

describe('lh-color-picker a11y', () => {
  it('触发器 button 语义：aria-expanded / aria-disabled（端侧口径对齐 uniapp）', () => {
    const closed = getColorPickerTriggerAria(false, false)
    expect(closed.role).toBe('button')
    expect(closed.expanded).toBe(false)
    expect(closed.disabled).toBe(false)
    const opened = getColorPickerTriggerAria(true, true)
    expect(opened.expanded).toBe(true)
    expect(opened.disabled).toBe(true)
  })

  it('滑杆可达名称（share locales colorPicker.* 真源）', () => {
    expect(getColorPickerAriaLabel()).toBe('颜色选择器')
    expect(getColorPickerHueAriaLabel()).toBe('色相')
    expect(getColorPickerAlphaAriaLabel()).toBe('透明度')
  })
})

describe('lh-virtual-list a11y', () => {
  it('视口 role=list，窗口项 role=listitem（端侧轻量口径）', () => {
    expect(getVirtualListAriaAttrs().role).toBe('list')
    const view = buildVirtualListView(
      { ...LH_VIRTUAL_LIST_DEFAULTS, data: ['a', 'b', 'c'], height: 100 },
      0,
      100,
    )
    expect(view.items.length).toBeGreaterThan(0)
    view.items.forEach((item) => expect(item.ariaRole).toBe('listitem'))
  })
})

/**
 * lh-image-preview 单测：端侧 logic 胶水 + Component 调度模拟（wx.previewImage mock）
 *
 * - logic 层：wx.previewImage 调用参数构建（buildOpenParams：默认下标 /
 *   循环归一 / 边界钳制 / 空数组守卫）、视图状态映射（开合态类名 /
 *   下标文案 / aria 兜底）
 * - Component 层：properties 默认值、attached 首屏视图数据、open() 调度
 *   wx.previewImage（参数正确 + 成功回写 modelValue 与 change 事件 /
 *   fail 兜底告警）、close() 行为、onTriggerTap 续看、observers 联动重算
 *
 * share core 的下标换算 / 开合判定 / 文案 / 无障碍纯函数底座由 share 仓单测
 * 覆盖，此处只测端侧包装与调度消费。wx.previewImage 为全局 mock（副作用
 * 留在组件方法层，logic 层纯函数可直测）。
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buildOpenParams,
  createLhImagePreviewViewState,
  resolveCurrentIndex,
  LH_IMAGE_PREVIEW_CLOSED,
} from '../../src/components/lh-image-preview/logic'
import { createLhImagePreviewOptions } from '../../src/components/lh-image-preview/lh-image-preview'
import { LH_IMAGE_PREVIEW_DEFAULTS } from '../../src/components/lh-image-preview/types'
import type { WxComponentOptions, WxComponentInstance } from '../../src/types/wx'
import type { LhImagePreviewProps } from '../../src/components/lh-image-preview/types'

const images = [
  'https://lhgb.top/images/ink-1.jpg',
  'https://lhgb.top/images/ink-2.jpg',
  'https://lhgb.top/images/ink-3.jpg',
  'https://lhgb.top/images/ink-4.jpg',
]

const base: LhImagePreviewProps = { images, ...LH_IMAGE_PREVIEW_DEFAULTS }

/** wx.previewImage 调用参数形态（对齐组件方法调用口径） */
interface WxPreviewImageOptions {
  urls: string[]
  current?: string
  success?: () => void
  fail?: (result: { errMsg?: string }) => void
}

/** wx 全局 stub：previewImage 默认同步触发 success（失败形态由用例覆盖） */
let wxStub: { previewImage: ReturnType<typeof vi.fn> }

function makeWxStub(
  previewImage: (opts: WxPreviewImageOptions) => void = (opts) => opts.success?.(),
) {
  return { previewImage: vi.fn(previewImage) }
}

/** 模拟组件实例（行为对齐 runtime-smoke 的 FakeInstance） */
interface FakeInstance extends WxComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
  open?(index?: number): void
  close?(): void
  onTriggerTap?(): void
}

function mount(
  options: WxComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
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

/** properties 变化 → 触发 observers */
function patchProps(
  inst: FakeInstance,
  options: WxComponentOptions,
  patch: Record<string, unknown>,
) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

/** 取 wx.previewImage 最近一次调用参数（mock.calls 元素为参数数组） */
function lastCallOpts(): WxPreviewImageOptions {
  const calls = wxStub.previewImage.mock.calls as Array<[WxPreviewImageOptions]>
  return calls[calls.length - 1][0]
}

describe('lh-image-preview logic（open 参数构建）', () => {
  beforeEach(() => {
    wxStub = makeWxStub()
    vi.stubGlobal('wx', wxStub)
  })

  it('默认值与 LH_IMAGE_PREVIEW_DEFAULTS 一致（对齐 share 契约）', () => {
    expect(LH_IMAGE_PREVIEW_DEFAULTS).toMatchObject({
      loop: true,
      showIndex: true,
      swipeDuration: 300,
      closeOnPressOverlay: true,
      showClose: true,
      minZoom: 1,
      maxZoom: 3,
    })
    expect(LH_IMAGE_PREVIEW_CLOSED).toBe(-1)
  })

  it('buildOpenParams 默认从第 0 张打开：urls / current / index 对齐', () => {
    const params = buildOpenParams({ ...base })
    expect(params).toEqual({
      urls: images,
      index: 0,
      current: images[0],
    })
  })

  it('buildOpenParams 指定下标：current = images[index]', () => {
    expect(buildOpenParams({ ...base }, 2)).toMatchObject({ index: 2, current: images[2] })
  })

  it('循环归一：loop=true 时越界 / 负数按总数取模回绕', () => {
    expect(buildOpenParams({ ...base }, 5)).toMatchObject({ index: 1, current: images[1] })
    expect(buildOpenParams({ ...base }, -1)).toMatchObject({ index: 3, current: images[3] })
    expect(buildOpenParams({ ...base }, 4)).toMatchObject({ index: 0, current: images[0] })
  })

  it('非循环钳制：loop=false 时越界钳到末张、负数钳到首张', () => {
    expect(buildOpenParams({ ...base, loop: false }, 5)).toMatchObject({
      index: 3,
      current: images[3],
    })
    expect(buildOpenParams({ ...base, loop: false }, -2)).toMatchObject({
      index: 0,
      current: images[0],
    })
  })

  it('空数组守卫：images 为空 / 未传 / 全空串时返回 null', () => {
    expect(buildOpenParams({ ...base, images: [] })).toBeNull()
    expect(buildOpenParams({})).toBeNull()
    expect(buildOpenParams({ ...base, images: ['', undefined, null] as unknown as string[] })).toBeNull()
  })

  it('images 契约归一：非字符串元素转串 + 去空（share resolveImagePreviewProps）', () => {
    const params = buildOpenParams({ ...base, images: ['a.jpg', '', 'b.jpg'] })
    expect(params?.urls).toEqual(['a.jpg', 'b.jpg'])
    expect(params?.current).toBe('a.jpg')
  })
})

describe('lh-image-preview logic（视图状态映射）', () => {
  beforeEach(() => {
    wxStub = makeWxStub()
    vi.stubGlobal('wx', wxStub)
  })

  it('关闭态（默认 modelValue=-1）：无 --visible 修饰 / open=false / 文案空串', () => {
    const view = createLhImagePreviewViewState({ ...base })
    expect(view.classes).toEqual(['lh-image-preview'])
    expect(view.open).toBe(false)
    expect(view.indexText).toBe('')
    // aria 兜底：current=-1 被 share 钳到首张口径
    expect(view.ariaLabel).toBe('图片预览 第 1 / 4 张')
  })

  it('打开态：--visible 修饰 + 下标文案「2 / 4」+ open=true', () => {
    const view = createLhImagePreviewViewState({ ...base, modelValue: 1 })
    expect(view.classes).toEqual(['lh-image-preview', 'lh-image-preview--visible'])
    expect(view.open).toBe(true)
    expect(view.indexText).toBe('2 / 4')
    expect(view.ariaLabel).toBe('图片预览 第 2 / 4 张')
  })

  it('show-index=false：下标文案置空（类名 / 开合态 / aria 不受影响）', () => {
    const view = createLhImagePreviewViewState({ ...base, modelValue: 1, showIndex: false })
    expect(view.indexText).toBe('')
    expect(view.open).toBe(true)
    expect(view.ariaLabel).toBe('图片预览 第 2 / 4 张')
  })

  it('modelValue 越界（>= total）：isPreviewOpen 判开但文案钳到末张口径', () => {
    const view = createLhImagePreviewViewState({ ...base, modelValue: 10 })
    expect(view.open).toBe(true)
    expect(view.indexText).toBe('11 / 4')
    expect(view.ariaLabel).toBe('图片预览 第 4 / 4 张')
  })

  it('resolveCurrentIndex：受控 modelValue 透传（-1 关闭哨兵）', () => {
    expect(resolveCurrentIndex({ ...base, modelValue: 2 })).toBe(2)
    expect(resolveCurrentIndex({ ...base })).toBe(-1)
    expect(resolveCurrentIndex({ images: [] })).toBe(-1)
  })
})

describe('lh-image-preview Component 调度模拟', () => {
  beforeEach(() => {
    wxStub = makeWxStub()
    vi.stubGlobal('wx', wxStub)
  })

  it('properties 默认值与契约一致', () => {
    const props = createLhImagePreviewOptions().properties as Record<string, { value?: unknown }>
    expect(props.images?.value).toEqual([])
    expect(props['model-value']?.value).toBe(-1)
    expect(props.loop?.value).toBe(true)
    expect(props['show-index']?.value).toBe(true)
    expect(props['swipe-duration']?.value).toBe(300)
    expect(props['close-on-press-overlay']?.value).toBe(true)
    expect(props['show-close']?.value).toBe(true)
    expect(props['min-zoom']?.value).toBe(1)
    expect(props['max-zoom']?.value).toBe(3)
  })

  it('attached 产出首屏视图数据（关闭态）', () => {
    const inst = mount(createLhImagePreviewOptions(), { images })
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-image-preview'])
    expect(data.open).toBe(false)
    expect(data.indexText).toBe('')
    expect(typeof data.ariaLabel).toBe('string')
  })

  it('open() 调度 wx.previewImage：urls / current 参数正确（默认第 0 张）', () => {
    const inst = mount(createLhImagePreviewOptions(), { images })
    inst.open?.()
    expect(lastCallOpts().urls).toEqual(images)
    expect(lastCallOpts().current).toBe(images[0])
  })

  it('open(2)：current 指向对应下标', () => {
    const inst = mount(createLhImagePreviewOptions(), { images })
    inst.open?.(2)
    expect(lastCallOpts().urls).toEqual(images)
    expect(lastCallOpts().current).toBe(images[2])
  })

  it('open() 成功：回写 modelValue + change 事件 + 视图态联动', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    inst.open?.(2)
    // setData 回写（switch 同款口径）
    expect(inst.data['model-value']).toBe(2)
    // change 事件 detail: { index }
    expect(inst.events).toContainEqual({ name: 'change', detail: { index: 2 } })
    // update:model-value 回写通道（对齐 dialog / drawer 既有事件口径）
    expect(inst.events).toContainEqual({ name: 'update:model-value', detail: { value: 2 } })
    // 视图态联动：--visible 修饰 + 下标文案
    const data = inst.data as Record<string, unknown>
    expect(data.classes).toEqual(['lh-image-preview', 'lh-image-preview--visible'])
    expect(data.indexText).toBe('3 / 4')
    expect(data.open).toBe(true)
  })

  it('open(5) 循环归一：wx.previewImage current = images[1]，change 事件 index=1', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    inst.open?.(5)
    expect(lastCallOpts().urls).toEqual(images)
    expect(lastCallOpts().current).toBe(images[1])
    expect(inst.events).toContainEqual({ name: 'change', detail: { index: 1 } })
  })

  it('loop=false 时 open(5) 钳制到末张', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images, loop: false })
    inst.open?.(5)
    expect(lastCallOpts().current).toBe(images[3])
    expect(inst.events).toContainEqual({ name: 'change', detail: { index: 3 } })
  })

  it('空数组守卫：open() 不调度 wx.previewImage 且告警', () => {
    wxStub = makeWxStub(vi.fn())
    vi.stubGlobal('wx', wxStub)
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images: [] })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    inst.open?.()
    expect(wxStub.previewImage).not.toHaveBeenCalled()
    expect(inst.events).toEqual([])
    expect(warn).toHaveBeenCalledWith('[lh-ui] lh-image-preview images 为空，未打开预览')
    warn.mockRestore()
  })

  it('open() fail 兜底：告警且不抛错 / 不回写 / 不抛事件', () => {
    wxStub = makeWxStub((opts) => opts.fail?.({ errMsg: 'previewImage:fail' }))
    vi.stubGlobal('wx', wxStub)
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => inst.open?.(1)).not.toThrow()
    expect(warn).toHaveBeenCalledWith(
      '[lh-ui] lh-image-preview wx.previewImage 调用失败：previewImage:fail',
    )
    expect(inst.events).toEqual([])
    // fail 不回写：model-value 从未被 setData 写入
    expect(inst.data['model-value']).toBeUndefined()
    warn.mockRestore()
  })

  it('close()：置 modelValue=-1 + close 事件（无原生关闭 API，登记差异）', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    inst.open?.(1)
    inst.events.length = 0
    inst.close?.()
    expect(inst.data['model-value']).toBe(-1)
    expect(inst.events).toContainEqual({ name: 'close', detail: {} })
    expect(inst.events).toContainEqual({ name: 'update:model-value', detail: { value: -1 } })
    const data = inst.data as Record<string, unknown>
    expect(data.open).toBe(false)
    expect(data.classes).toEqual(['lh-image-preview'])
  })

  it('onTriggerTap：未打开时从默认第 0 张打开', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    inst.onTriggerTap?.()
    expect(lastCallOpts().urls).toEqual(images)
    expect(lastCallOpts().current).toBe(images[0])
    expect(inst.events).toContainEqual({ name: 'change', detail: { index: 0 } })
  })

  it('onTriggerTap：已打开时从当前下标续看', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images, 'model-value': 2 })
    inst.onTriggerTap?.()
    expect(lastCallOpts().current).toBe(images[2])
    expect(inst.events).toContainEqual({ name: 'change', detail: { index: 2 } })
  })

  it('observers 联动：model-value 变化重算开合态与下标文案', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images })
    patchProps(inst, options, { 'model-value': 2 })
    const data = inst.data as Record<string, unknown>
    expect(data.open).toBe(true)
    expect(data.indexText).toBe('3 / 4')
    expect(data.classes).toContain('lh-image-preview--visible')
    patchProps(inst, options, { 'model-value': -1 })
    expect((inst.data as { open: boolean }).open).toBe(false)
  })

  it('observers 联动：show-index=false 文案置空（开合态保留）', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images, 'model-value': 1 })
    patchProps(inst, options, { 'show-index': false })
    const data = inst.data as Record<string, unknown>
    expect(data.indexText).toBe('')
    expect(data.open).toBe(true)
  })

  it('observers 联动：images 变化重算（清空后回到关闭态文案）', () => {
    const options = createLhImagePreviewOptions()
    const inst = mount(options, { images, 'model-value': 1 })
    patchProps(inst, options, { images: [] })
    const data = inst.data as Record<string, unknown>
    expect(data.open).toBe(false)
    expect(data.indexText).toBe('')
    expect(data.ariaLabel).toBe('图片预览')
  })
})

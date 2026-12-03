/**
 * lh-color-picker logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  applyPointerToHsv,
  buildPointerStyle,
  buildPredefineSwatches,
  buildSaturationStyle,
  buildThumbStyle,
  formatFromHsv,
  getColorPickerClasses,
  hsvFromModelValue,
  LH_COLOR_PICKER_DEFAULTS,
  parseToHsv,
  ratioFromPoint,
} from '../../src/components/lh-color-picker/logic'

describe('lh-color-picker logic', () => {
  it('触发器类（share getColorPickerClassNames 真源）+ --empty 修饰', () => {
    expect(getColorPickerClasses({ ...LH_COLOR_PICKER_DEFAULTS }, false, false)).toEqual([
      'lh-color-picker',
      'lh-color-picker--medium',
      'lh-color-picker--empty',
    ])
    expect(
      getColorPickerClasses({ ...LH_COLOR_PICKER_DEFAULTS, size: 'small', disabled: true }, true, true),
    ).toEqual([
      'lh-color-picker',
      'lh-color-picker--small',
      'lh-color-picker--disabled',
      'lh-color-picker--open',
    ])
  })

  it('model-value → hsv → 输出（share parseColorString / formatColor 真源）', () => {
    const hsv = hsvFromModelValue('#ff0000')
    expect(hsv.h).toBe(0)
    expect(hsv.s).toBe(1)
    expect(hsv.v).toBe(1)
    // 解析失败回退红色
    const fallback = hsvFromModelValue('not-a-color')
    expect(fallback.h).toBe(0)
    expect(formatFromHsv(hsv, 'hex')).toBe('#ff0000')
    expect(formatFromHsv(hsv, 'rgb')).toBe('rgb(255, 0, 0)')
    // 非法 format 回退 hex
    expect(formatFromHsv(hsv, 'unknown')).toBe('#ff0000')
  })

  it('parseToHsv：合法 hex / rgb 字符串 → hsv，非法判否', () => {
    expect(parseToHsv('#00ff00')?.h).toBe(120)
    expect(parseToHsv('rgb(0, 0, 255)')?.h).toBe(240)
    expect(parseToHsv('nope')).toBe(null)
  })

  it('拖拽换算（uniapp MP 分支同构）：饱和度板 / 色相 / 透明度', () => {
    const rect = { left: 0, top: 0, width: 100, height: 120 }
    const hsv = { h: 0, s: 0, v: 1, a: 1 }
    // 饱和度板：x → s，y 取反 → v
    expect(applyPointerToHsv(hsv, 'saturation', { x: 50, y: 60 }, rect)).toEqual({
      h: 0,
      s: 0.5,
      v: 0.5,
      a: 1,
    })
    // 色相：x → h（0~360）
    expect(applyPointerToHsv(hsv, 'hue', { x: 50, y: 0 }, rect).h).toBe(180)
    // 透明度：x → a
    expect(applyPointerToHsv(hsv, 'alpha', { x: 25, y: 0 }, rect).a).toBe(0.25)
    // 比值 clamp：越界坐标钳到 [0, 1]
    expect(ratioFromPoint({ x: -10, y: 200 }, rect)).toEqual({ x: 0, y: 1 })
  })

  it('面板视图 style：饱和度纯色 / 指针 / 拇指 / 预设色板', () => {
    const hsv = { h: 120, s: 0.5, v: 0.8, a: 1 }
    expect(buildSaturationStyle(hsv)).toContain('hsl(120, 100%, 50%)')
    expect(buildPointerStyle(hsv)).toContain('left: 50%;')
    expect(buildPointerStyle(hsv)).toContain('top: 20%;')
    expect(buildThumbStyle(0.25)).toContain('left: 25%;')
    expect(buildPredefineSwatches(['#ff0000', 'bad-color'])).toEqual([{ color: '#ff0000' }])
  })
})
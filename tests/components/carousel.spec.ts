/**
 * lh-carousel 单测：端侧 logic 胶水（swiper 封装形态）
 *
 * 页序数学真源在 share core/carousel（core 单测唯一一份在 share 仓）；
 * 这里只测 wxapp 端的视图状态映射与收口语义。
 */
import { describe, expect, it } from 'vitest'
import {
  buildCarouselViewState,
  isCarouselControlled,
} from '../../src/components/lh-carousel/logic'
import { createLhCarouselOptions } from '../../src/components/lh-carousel/lh-carousel'
import type { LhCarouselProps } from '../../src/components/lh-carousel/logic'

const base: LhCarouselProps = {
  modelValue: undefined as unknown as number,
  count: 3,
  autoplay: 0,
  loop: true,
  indicator: 'dots',
  indicatorPosition: 'bottom',
  height: 200,
  showArrow: false,
  disabled: false,
  ariaLabel: '',
}

describe('lh-carousel logic（swiper 视图状态映射）', () => {
  it('根类名 / dots 产出（BEM 真源 share core）', () => {
    const view = buildCarouselViewState(base, 0)
    expect(view.classes).toContain('lh-carousel')
    expect(view.classes).toContain('lh-carousel--indicator-dots')
    expect(view.classes).toContain('lh-carousel--indicator-bottom')
    expect(view.showDots).toBe(true)
    expect(view.dots).toHaveLength(3)
    expect(view.dots[0].classes).toContain('lh-carousel__dot--active')
    expect(view.dots[1].classes).not.toContain('lh-carousel__dot--active')
  })

  it('overlay 位置与 none 形态', () => {
    const overlay = buildCarouselViewState({ ...base, indicatorPosition: 'overlay' }, 0)
    expect(overlay.classes).toContain('lh-carousel--indicator-overlay')

    const none = buildCarouselViewState({ ...base, indicator: 'none' }, 0)
    expect(none.showDots).toBe(false)
    expect(none.classes).not.toContain('lh-carousel--indicator-bottom')
  })

  it('autoplay / circular 映射（0 不自动；单页不循环）', () => {
    expect(buildCarouselViewState(base, 0).swiperAutoplay).toBe(false)
    const on = buildCarouselViewState({ ...base, autoplay: 3000 }, 0)
    expect(on.swiperAutoplay).toBe(true)
    expect(on.swiperInterval).toBe(3000)
    const off = buildCarouselViewState({ ...base, autoplay: 3000, disabled: true }, 0)
    expect(off.swiperAutoplay).toBe(false)
    const single = buildCarouselViewState({ ...base, count: 1 }, 0)
    expect(single.swiperCircular).toBe(false)
  })

  it('页序归一：越界回绕（loop）与钳制（非 loop）', () => {
    expect(buildCarouselViewState(base, 3).current).toBe(0)
    expect(buildCarouselViewState(base, -1).current).toBe(2)
    const noLoop = buildCarouselViewState({ ...base, loop: false }, 7)
    expect(noLoop.current).toBe(2)
  })

  it('count 为 0 时不渲染指示器', () => {
    const empty = buildCarouselViewState({ ...base, count: 0 }, 0)
    expect(empty.showDots).toBe(false)
    expect(empty.dots).toHaveLength(0)
  })

  it('count 小数 / 负数钳制为非负整数（页数与 dots 对齐）', () => {
    const fractional = buildCarouselViewState({ ...base, count: 2.7 }, 0)
    expect(fractional.count).toBe(2)
    expect(fractional.dots).toHaveLength(2)
    const negative = buildCarouselViewState({ ...base, count: -1 }, 0)
    expect(negative.count).toBe(0)
    expect(negative.showDots).toBe(false)
  })

  it('ariaLabel：未传时走 share 可达名称兜底，传值时优先', () => {
    const fallback = buildCarouselViewState(base, 1)
    expect(typeof fallback.ariaLabel).toBe('string')
    expect(fallback.ariaLabel.length).toBeGreaterThan(0)
    const labeled = buildCarouselViewState({ ...base, ariaLabel: '商品图轮播' }, 1)
    expect(labeled.ariaLabel).toBe('商品图轮播')
  })

  it('swiperInterval：autoplay > 0 跟随传入值，为 0 时取占位值（不参与行为）', () => {
    expect(buildCarouselViewState(base, 0).swiperInterval).toBe(3_000)
    expect(buildCarouselViewState({ ...base, autoplay: 5_000 }, 0).swiperInterval).toBe(5_000)
  })

  it('受控判定与 properties 默认值（防跨端漂移）', () => {
    expect(isCarouselControlled(base)).toBe(false)
    expect(isCarouselControlled({ ...base, modelValue: 1 })).toBe(true)

    const props = createLhCarouselOptions().properties as Record<
      string,
      { value?: unknown }
    >
    expect(props.count?.value).toBe(0)
    expect(props.autoplay?.value).toBe(0)
    expect(props.loop?.value).toBe(true)
    expect(props.indicator?.value).toBe('dots')
    expect(props['indicator-position']?.value).toBe('bottom')
    expect(props.height?.value).toBe(200)
    expect(props.disabled?.value).toBe(false)
  })
})

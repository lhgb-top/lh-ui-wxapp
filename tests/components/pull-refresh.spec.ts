/**
 * lh-pull-refresh 单测：端侧 logic 胶水（scroll-view refresher 载体形态）
 *
 * 状态机真源在 share core/pull-refresh（core 单测唯一一份在 share 仓）；
 * 这里测 wxapp 端的视图状态映射与收口语义。
 */
import { describe, expect, it } from 'vitest'
import { createLhPullRefreshViewState } from '../../src/components/lh-pull-refresh/logic'
import { createLhPullRefreshOptions } from '../../src/components/lh-pull-refresh/lh-pull-refresh'
import { LH_PULL_REFRESH_DEFAULTS, type LhPullRefreshProps } from '../../src/components/lh-pull-refresh/types'

const base: LhPullRefreshProps = { ...LH_PULL_REFRESH_DEFAULTS }

describe('lh-pull-refresh logic（refresher 视图状态映射）', () => {
  it('默认值与 LH_PULL_REFRESH_DEFAULTS 一致', () => {
    expect(LH_PULL_REFRESH_DEFAULTS.headHeight).toBe(50)
    expect(LH_PULL_REFRESH_DEFAULTS.disabled).toBe(false)
    expect(LH_PULL_REFRESH_DEFAULTS.modelValue).toBe(false)
  })

  it('根类名；默认 headText 走语言包兜底', () => {
    const idle = createLhPullRefreshViewState(base, 0)
    expect(idle.classes).toEqual(['lh-pull-refresh'])
    expect(idle.headText).toBe('下拉即可刷新')
    expect(idle.refresherEnabled).toBe(true)
    expect(idle.refresherTriggered).toBe(false)
  })

  it('下拉位移过阈值：loosing 状态与文案', () => {
    const loosing = createLhPullRefreshViewState({ ...base, headHeight: 50 }, 70)
    expect(loosing.classes).toContain('lh-pull-refresh--loosing')
    expect(loosing.headText).toBe('释放即可刷新')
  })

  it('loading 态：文案 + refresher-triggered + aria-busy', () => {
    const loading = createLhPullRefreshViewState({ ...base, modelValue: true }, 0)
    expect(loading.classes).toContain('lh-pull-refresh--loading')
    expect(loading.headText).toBe('正在刷新…')
    expect(loading.refresherTriggered).toBe(true)
    expect(loading.ariaBusy).toBe(true)
  })

  it('禁用：refresherEnabled=false', () => {
    const disabled = createLhPullRefreshViewState({ ...base, disabled: true }, 0)
    expect(disabled.refresherEnabled).toBe(false)
  })

  it('自定义文案优先于语言包兜底', () => {
    const custom = createLhPullRefreshViewState(
      { ...base, pullingText: '使劲拉', loosingText: '松手吧', loadingText: '转圈中', successText: '好了' },
      20,
    )
    expect(custom.headText).toBe('使劲拉')
    const loosing = createLhPullRefreshViewState(
      { ...base, loosingText: '松手吧' },
      70,
    )
    expect(loosing.headText).toBe('松手吧')
  })

  it('pulling 态（未过阈值）：--pulling 修饰与下拉文案', () => {
    const pulling = createLhPullRefreshViewState(base, 20)
    expect(pulling.classes).toContain('lh-pull-refresh--pulling')
    expect(pulling.headText).toBe('下拉即可刷新')
    expect(pulling.ariaBusy).toBe(false)
  })

  it('properties 默认值与 LH_PULL_REFRESH_DEFAULTS 一致（kebab 键归一）', () => {
    const props = createLhPullRefreshOptions().properties as Record<string, { value?: unknown }>
    expect(props['model-value']?.value).toBe(false)
    expect(props['head-height']?.value).toBe(50)
    expect(props.disabled?.value).toBe(false)
    expect(props['pulling-text']?.value).toBe('')
  })
})

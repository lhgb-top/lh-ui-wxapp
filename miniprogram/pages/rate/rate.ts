/**
 * rate demo
 */
Page({
  data: {
    score: 3,
    scoreText: 4,
    scoreTen: 7,
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
  onScoreTextChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ scoreText: event.detail?.value ?? 0 })
  },
  onTenChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: number } }) {
    this.setData({ scoreTen: event.detail?.value ?? 0 })
  },
})

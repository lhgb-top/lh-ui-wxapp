Page({
  data: {
    items: [] as number[],
    loading: false,
    finished: false,
    error: false,
    attempts: 0,
  },
  onLoad() {
    const attempts = (this.data.attempts as number) + 1
    this.setData({ attempts })
    if (attempts === 1) {
      // 第一次触底模拟加载失败（底部出现「点击重试」）
      this.setData({ error: true })
      return
    }
    this.setData({ loading: true })
    setTimeout(() => {
      const items = [...(this.data.items as number[])]
      for (let i = 0; i < 8; i += 1) items.push(items.length + 1)
      this.setData({
        items,
        loading: false,
        finished: items.length >= 20,
      })
    }, 600)
  },
  onErrorUpdate() {
    this.setData({ error: false })
  },
})

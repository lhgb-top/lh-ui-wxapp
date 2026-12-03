Page({
  data: {
    refreshing: false,
    items: [1, 2, 3] as number[],
    times: 0,
  },

  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },

  onRefresh() {
    setTimeout(() => {
      this.setData({
        times: (this.data.times as number) + 1,
      })
      const items = [1, 2, 3].map((i) => i + ((this.data.times as number) * 3))
      this.setData({ items, refreshing: false })
    }, 800)
  },
})

Page({
  data: {
    controlled: 65_000,
    finished: false,
  },
  tick() {
    this.setData({ controlled: Math.max(0, this.data.controlled - 1000) })
  },
  onFinish() {
    this.setData({ finished: true })
  },
})

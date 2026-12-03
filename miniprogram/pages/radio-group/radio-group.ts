Page({
  data: {
    picked1: 'ink',
    picked2: 'gongbi',
    picked3: 'xieyi',
  },
  onChange1(event: { detail?: { value?: unknown } }) {
    this.setData({ picked1: event.detail?.value })
  },
  onChange2(event: { detail?: { value?: unknown } }) {
    this.setData({ picked2: event.detail?.value })
  },
  onChange3(event: { detail?: { value?: unknown } }) {
    this.setData({ picked3: event.detail?.value })
  },
})

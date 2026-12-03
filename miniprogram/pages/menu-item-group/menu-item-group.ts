Page({
  data: {
    active: 'ink',
  },
  onSelect(event: { detail?: { index?: unknown } }) {
    this.setData({ active: String(event.detail?.index ?? '') })
  },
})

Page({
  data: {
    values1: ['ink', 'blank'],
    values2: ['gongbi'],
    values3: ['xieyi'],
  },
  onChange1(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values1: event.detail?.values ?? [] })
  },
  onChange2(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values2: event.detail?.values ?? [] })
  },
  onChange3(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values3: event.detail?.values ?? [] })
  },
  checkAll() {
    this.setData({ values1: ['ink', 'danqing', 'gongbi', 'xieyi'] })
  },
  checkNone() {
    this.setData({ values1: [] })
  },
})

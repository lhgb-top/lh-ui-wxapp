/**
 * skeleton demo
 */
Page({
  data: {
    loading: true,
  },
  onToggleLoading(this: { data: { loading: boolean }; setData: (d: Record<string, unknown>) => void }) {
    this.setData({ loading: !this.data.loading })
  },
})

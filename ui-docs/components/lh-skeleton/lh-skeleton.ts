/**
 * 风默文学 · 骨架屏
 * rows 形如 ['cover','title','line','short']，由页面按版式传入
 *（允许重复形状，如两张卡片各一行 title）
 * 内部把 rows 映射成带唯一 key 的对象供 wx:key 使用，
 * 避免 wx:key="*this" 遇到重复形状时报 "Do not set same key"
 */
Component({
  properties: {
    rows: { type: Array, value: ['title', 'line', 'short'] },
  },
  data: {
    rowList: [] as Array<{ type: string; key: number }>,
  },
  observers: {
    rows(rows: unknown) {
      const list = Array.isArray(rows) ? (rows as string[]) : []
      this.setData({
        rowList: list.map((type, index) => ({ type, key: index })),
      })
    },
  },
  lifetimes: {
    attached() {
      // 默认值（未传 rows）不会触发 observer，attached 兜底一次
      const list = (this.data.rows as string[]) || []
      this.setData({
        rowList: list.map((type, index) => ({ type, key: index })),
      })
    },
  },
})

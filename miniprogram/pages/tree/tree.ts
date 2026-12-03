/**
 * tree demo
 */
Page({
  data: {
    value: '' as string,
    expanded: ['1'],
    data: [
      {
        key: '1',
        label: '一级节点 1',
        children: [
          { key: '1-1', label: '二级节点 1-1' },
          { key: '1-2', label: '二级节点 1-2' },
        ],
      },
      { key: '2', label: '一级节点 2' },
    ],
  },
  onSelect(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { key?: string } }) {
    this.setData({ value: event.detail?.key ?? '' })
  },
})

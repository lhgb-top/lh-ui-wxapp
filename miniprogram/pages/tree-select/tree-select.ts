/**
 * tree-select demo
 */
Page({
  data: {
    value: '' as string,
    multi: [] as string[],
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
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onMultiChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string[] } }) {
    this.setData({ multi: event.detail?.value ?? [] })
  },
})

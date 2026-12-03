/**
 * virtual-list demo
 */
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: '列表项 ' + (i + 1),
    })),
    height: 320,
    itemSize: 48,
  },
})

/**
 * menu demo
 */
Page({
  data: {
    active: '2-1',
    openeds: ['1'],
  },
  onSelect(event: { detail: { index: string; indexPath: string[] } }) {
    console.log('select', event.detail)
  },
})

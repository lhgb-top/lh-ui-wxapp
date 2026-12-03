/**
 * color-picker demo
 */
Page({
  data: {
    color: '#2B4C7C',
    alphaColor: 'rgba(181, 61, 61, 0.8)',
    rgbColor: 'rgb(91, 140, 90)',
    predefine: [
      '#2B4C7C',
      '#5B8C5A',
      '#C4A35A',
      '#B23A3A',
      '#7A7A7A',
      '#000000',
      '#FFFFFF',
    ],
  },
  onChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
  onAlphaChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ alphaColor: event.detail?.value ?? '' })
  },
  onRgbChange(this: { setData: (d: Record<string, unknown>) => void }, event: { detail?: { value?: string } }) {
    this.setData({ rgbColor: event.detail?.value ?? '' })
  },
})

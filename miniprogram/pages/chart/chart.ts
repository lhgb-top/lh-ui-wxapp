/**
 * chart demo —— 折线 / 柱状 / 饼图 + 动画 / 图例 / tooltip / 空态演示
 *
 * 【真验证】canvas 2d 渲染、探针取色、触摸命中检测只有在开发者工具预览才
 * 能看到效果；本页覆盖各图型与开关，供 P0 走查。
 */
const LINE_LABELS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const LINE_SERIES = [
  { name: '访问量', data: [120, 200, 150, 80, 70, 110, 130] },
  { name: '下单量', data: [60, 90, 70, 40, 50, 30, 65] },
]
const BAR_LABELS = ['一季度', '二季度', '三季度', '四季度']
const BAR_SERIES = [
  { name: '营收', data: [320, 280, 410, 360] },
  { name: '成本', data: [180, 200, 230, 210] },
]
const AREA_LABELS = ['1 月', '2 月', '3 月', '4 月', '5 月', '6 月']
const AREA_SERIES = [
  { name: '活跃', data: [130, 165, 150, 190, 210, 245] },
  { name: '留存', data: [80, 95, 110, 120, 140, 160] },
]
const PIE_LABELS = ['青花瓷', '松花绿', '藤黄', '朱砂']
const PIE_SERIES = [{ name: '工艺占比', data: [35, 25, 20, 20] }]

Page({
  data: {
    lineData: { labels: LINE_LABELS, series: LINE_SERIES },
    barData: { labels: BAR_LABELS, series: BAR_SERIES },
    areaData: { labels: AREA_LABELS, series: AREA_SERIES },
    pieData: { labels: PIE_LABELS, series: PIE_SERIES },
    smooth: false,
    stack: false,
    donut: false,
    animated: true,
    emptyData: { labels: [], series: [] },
    lastSelect: '（触摸图表任意数据点）',
  },

  onSelect(event: { detail: { label: string; seriesName: string; value: number } }) {
    const d = event.detail
    this.setData({
      lastSelect: `${d.label}${d.seriesName ? ` · ${d.seriesName}` : ''}：${d.value}`,
    })
  },

  toggleSmooth() {
    this.setData({ smooth: !this.data.smooth })
  },

  toggleStack() {
    this.setData({ stack: !this.data.stack })
  },

  toggleDonut() {
    this.setData({ donut: !this.data.donut })
  },

  toggleAnimated() {
    this.setData({ animated: !this.data.animated })
  },

  /** 切换空数据态：验证空态占位与 canvas 节点按需重建 */
  toggleEmpty() {
    const empty = !this.data.lineData.series.length
    this.setData({
      lineData: empty
        ? { labels: LINE_LABELS, series: LINE_SERIES }
        : { labels: [], series: [] },
    })
  },
})

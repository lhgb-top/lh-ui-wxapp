/**
 * 风默文学 · 分割线
 *
 * 区隔内容的分割线：水平（可选文案）/ 垂直两种形态。
 * 文案走 text 属性（vue3 端走默认插槽，端内等价形态）。
 */

Component({
  properties: {
    /** 方向：horizontal（默认）/ vertical */
    direction: { type: String, value: 'horizontal' },
    /** 虚线 */
    dashed: { type: Boolean, value: false },
    /** 文案位置：left / center（默认）/ right */
    labelPosition: { type: String, value: 'center' },
    /** 文案（带文案时渲染 label 节点，默认插槽内容拼在其后） */
    text: { type: String, value: '' },
  },
})

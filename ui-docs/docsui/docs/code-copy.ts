/**
 * lh-ui · docsui 代码块复制（16 个组件文档页共享）
 *
 * demo-code 代码卡右上角复制按钮的通用 handler：data-code 取代码原文 →
 * wx.setClipboardData → 已复制 toast。页面以 `...codeCopy` 展开挂进 Page 对象
 * （小程序 Page 无 mixin，对象展开是本仓惯用的共享方式）。
 */

import { lhT } from '../../core/i18n'

export const codeCopy = {
  onCopyCode(this: unknown, e: WechatMiniprogram.TouchEvent) {
    const code = (e.currentTarget.dataset as { code?: string }).code || ''
    if (!code) return
    wx.setClipboardData({
      data: code,
      success: () => wx.showToast({ title: lhT('common.copyDone'), icon: 'none', duration: 800 }),
    })
  },
}

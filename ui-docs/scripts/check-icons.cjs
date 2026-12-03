/**
 * 图标库自检：运行期烘焙结果必须与「离线 base64」逐字节一致
 *
 * 为什么需要：utils/icons.ts 为了省体积，不再为每个 tone × 主题各存一份 base64，
 * 改成「一份 SVG + 运行期拼颜色 + 手写 ASCII base64 编码器」。手写编码器一旦有位运算
 * 或补位（=）错误，图标会整体显示为空白/花屏，而这类问题在模拟器上不报错、只看颜色不对
 * 也难发现。故用 Node 的 Buffer 作为参照实现在这里逐条比对全部组合。
 *
 * 检查项：
 *   1. 每枚图标 SVG 带显式 width/height=24 与 currentColor（image 组件硬要求）
 *   2. SVG 全 ASCII（运行期编码器只处理 ASCII）
 *   3. 320 个组合的 data URI 与 Node Buffer 结果完全一致
 *   4. 解码回来的 SVG 确实写入了对应色值
 *   5. 体积回执（主包图标文件 KB 数）
 *
 * 用法：node scripts/check-icons.cjs（需先 npm run build:tsc）
 * 退出码：任一断言失败 → 1
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const icons = require(path.join(ROOT, 'utils/icons.js'))

const { LH_ICON_SVG, LH_ICON_TONE_COLORS, lhIconSrc } = icons
let fails = 0
const ok = (msg) => console.log('  ✓ ' + msg)
const bad = (msg) => {
  fails++
  console.log('  ✗ ' + msg)
}

const names = Object.keys(LH_ICON_SVG)
const tones = Object.keys(LH_ICON_TONE_COLORS)
const themes = ['light', 'dark']

console.log('\n[图标库]')

// 1 + 2：源 SVG 约束
let srcBad = 0
for (const n of names) {
  const svg = LH_ICON_SVG[n]
  if (!/^<svg\s/.test(svg)) {
    srcBad++
    bad(n + ' 根标签损坏（压缩把标签名与属性拼在一起）')
  }
  if (!/width="24"/.test(svg) || !/height="24"/.test(svg)) {
    srcBad++
    bad(n + ' 缺显式 width/height=24')
  }
  if (!svg.includes('currentColor')) {
    srcBad++
    bad(n + ' 缺 currentColor 占位')
  }
  if (/[^\x00-\x7F]/.test(svg)) {
    srcBad++
    bad(n + ' 含非 ASCII 字符')
  }
  if (/\n/.test(svg)) {
    srcBad++
    bad(n + ' 未压缩（含换行）')
  }
}
if (!srcBad) ok(names.length + ' 枚图标源 SVG 合规（显式尺寸 / currentColor / 全 ASCII / 已压缩）')

// 3 + 4：逐个组合比对
let mismatch = 0
let combos = 0
for (const n of names) {
  for (const t of tones) {
    for (const th of themes) {
      combos++
      const color = LH_ICON_TONE_COLORS[t][th]
      const expectedSvg = LH_ICON_SVG[n].split('currentColor').join(color)
      const expected = 'data:image/svg+xml;base64,' + Buffer.from(expectedSvg, 'utf8').toString('base64')
      const actual = lhIconSrc(n, t, th)
      if (actual !== expected) {
        mismatch++
        if (mismatch <= 3) bad(n + ' / ' + t + ' / ' + th + ' 与离线 base64 不一致')
      }
    }
  }
}
if (!mismatch) ok(combos + ' 个组合（图标 × tone × 明暗）的 data URI 与离线结果逐字节一致')
else bad(mismatch + ' 个组合不一致')

// 4b：抽查解码内容是否真的写进色值
const probe = LH_ICON_SVG[names[0]]
const probeUri = lhIconSrc(names[0], 'accent', 'dark')
const decoded = Buffer.from(probeUri.replace('data:image/svg+xml;base64,', ''), 'base64').toString('utf8')
if (decoded === probe.split('currentColor').join(LH_ICON_TONE_COLORS.accent.dark)) ok('解码回填色值正确（accent/dark）')
else bad('解码后的 SVG 与预期不符')

// 5：体积回执
const size = fs.statSync(path.join(ROOT, 'utils/icons.js')).size
ok('utils/icons.js ' + (size / 1024).toFixed(1) + ' KB（旧方案约 168.8 KB）')

if (fails) {
  console.log('\n✗ 图标库自检未通过（' + fails + ' 项）')
  process.exit(1)
}
console.log('\n✓ 图标库自检通过')

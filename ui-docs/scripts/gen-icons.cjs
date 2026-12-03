/**
 * 风默文学 · 图标常量生成器
 *
 * 从内嵌的 Tabler Icons（MIT，outline 线性 24x24）源 SVG 生成 utils/icons.ts。
 * 源数据在 scripts/icon-sources.cjs（与 Generator 同为 scripts/ 豁免区，不进包体）。
 *
 * 色板按 styles/lh-tokens.wxss 的语义令牌值硬编码（生成产物禁手改令牌的等价约束）：
 *   ink      = --lh-ink-secondary  浅 #5C5852 / 深 #B5AC9C（菜单图标、工具栏）
 *   subtle   = --lh-ink-tertiary   浅 #8A847A / 深 #C4BAA6（箭头、清除等次要件）
 *   accent   = --lh-accent-primary 浅 #C45C48 / 深 #D97A64（勾选、删除等强调）
 *   onPrimary = --lh-accent-on-primary 浅 #FAF6ED / 深 #1E1A16（朱砂底上的图标）
 *
 * 体积策略（2026-12-01 主包瘦身）：
 *   旧产物「每图标 × 4 tone × 2 主题 = 8 份 base64」把同一段 path 存了 8 遍，
 *   且源 SVG 带换行缩进，40 枚图标膨胀到 168.8 KB。现改为：
 *     1) 每图标只存**一份**压缩空白后的 SVG（stroke 保留 currentColor）；
 *     2) 颜色由 tone 色板表在渲染时替换，run-time 转 base64 并缓存。
 *   → 主包该文件降到约 15 KB，且渲染产物与旧版逐字节一致（scripts/check-icons.cjs 守护）。
 *
 * 注意：image 组件要求 svg 带显式 width/height（官方文档「svg 格式不支持百分比单位」，
 * 根 svg 缺尺寸会按规范回退 100% 而不渲染——铃铛图标空白 bug 的根因），Tabler 源自带 24/24，
 * Generator 的 validate 强制保留。data URI 仍用 base64（百分号编码在 image 组件上不可靠），
 * base64 在运行期由 ascii 专用编码器生成（小程序无 btoa，且 svg 全为 ASCII，无需 UTF-8 处理）。
 *
 * 用法：node scripts/gen-icons.cjs（改图标清单请改 scripts/icon-sources.cjs 后重跑）
 */

const fs = require('fs')
const path = require('path')
const ICON_SOURCES = require('./icon-sources.cjs')

/** 语义描边色板：与令牌一一对应，深色取对比度增强值 */
const TONES = {
  ink: { light: '#5C5852', dark: '#B5AC9C' },
  subtle: { light: '#8A847A', dark: '#C4BAA6' },
  accent: { light: '#C45C48', dark: '#D97A64' },
  /** 朱砂底上的图标（勾选框选中态等）：= --lh-accent-on-primary */
  onPrimary: { light: '#FAF6ED', dark: '#1E1A16' },
}

/** 校验：svg 必须带显式尺寸（image 组件不支持百分比单位回退） */
function validate(name, svg) {
  if (!/^<svg/.test(svg)) throw new Error(name + ': 源必须是 <svg> 起头')
  if (!/width="24"/.test(svg) || !/height="24"/.test(svg)) throw new Error(name + ': 缺显式 width/height')
  if (!/stroke="currentColor"/.test(svg)) throw new Error(name + ': 缺 stroke=currentColor')
  // 运行期 base64 走 ASCII 单字节编码器，源里混入非 ASCII 会算错码
  if (/[^\x00-\x7F]/.test(svg)) throw new Error(name + ': 源含非 ASCII 字符（编码器只处理 ASCII）')
}

/**
 * 压缩：任意空白串压成单个空格（属性间、path 数据内都合法），再吃掉标签之间的空格。
 * 切勿「直接删掉换行」——源 SVG 是多行属性，删了会拼成 <svgxmlns="…"，整枚图标变空白。
 */
function minify(svg) {
  return svg
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .replace(/\s+>/g, '>')
    .trim()
}

function emit() {
  const names = Object.keys(ICON_SOURCES).sort()
  const svgLines = []
  for (const name of names) {
    const svg = ICON_SOURCES[name]
    validate(name, svg)
    // 单引号包裹；svg 内无单引号（属性统一双引号），无需转义
    const flat = minify(svg)
    // 压缩后必须还是合法的 <svg 起头（防止标签与属性被拼接到一起）
    if (!/^<svg\s/.test(flat)) throw new Error(name + ': 压缩后根标签损坏：' + flat.slice(0, 40))
    svgLines.push("  '" + name + "': '" + flat + "',")
  }
  const union = names.map((n) => "  | '" + n + "'").join('\n')
  const toneUnion = Object.keys(TONES).map((t) => "'" + t + "'").join(' | ')
  const toneDocs = Object.entries(TONES)
    .map(([t, c]) => ' *   ' + t + ' 浅 ' + c.light + ' / 深 ' + c.dark)
    .join('\n')
  const toneColors = Object.entries(TONES)
    .map(([t, c]) => "  " + t + ": { light: '" + c.light + "', dark: '" + c.dark + "' },")
    .join('\n')
  /** kebab 图标名 → camel 引用键（TS 层按 camel 引用，避免中划线必须字面量下标） */
  const camel = (n) => n.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
  const nameMap = names.map((n) => "  " + camel(n) + ": '" + n + "',").join('\n')

  const ts = `/**
 * 风默文学 · 图标常量（自动生成）
 *
 * 生成器：scripts/gen-icons.cjs（源 SVG = Tabler Icons outline，MIT，经 scripts/icon-sources.cjs 内嵌）。
 * 禁止手工编辑——改图标请编辑生成器与源清单后重跑。
 *
 * 结构：
 *   LH_ICON_SVG[name]            压缩后的 SVG 源（stroke=currentColor，全 ASCII）
 *   LH_ICON_TONE_COLORS[tone][明暗] 语义描边色
 *   lhIconSrc(name, tone, theme) 运行期烘焙颜色 → base64 data URI（带缓存）
 * tone 色板（语义描边色，与令牌一一对应）：
${toneDocs}
 * 渲染层：lh-ui/components/lh-icon 按当前主题取 light/dark 变体。
 * LH_ICON_NAME：图标名常量表（camel 键 → kebab 图标名）——TS 层引用图标一律走本表
 *   （用户规范：不得散落字面量）；wxml 属性里的名字属平台豁免（模板无法引用 TS 常量，同 LH_ROUTES 之于 app.json）。
 */

export type LhIconTone = ${toneUnion}

export type LhIconName =
${union}

/** 明暗两套色值（与 theme.json / lh-tokens 的 darkmode 通道对齐） */
export type LhIconTheme = 'light' | 'dark'

export const LH_ICON_NAME = {
${nameMap}
} as const

export const LH_ICON_TONE_COLORS: Record<LhIconTone, Record<LhIconTheme, string>> = {
${toneColors}
}

/** 图标名 → 单份压缩 SVG（\`currentColor\` 占位，避免每色各存一份） */
export const LH_ICON_SVG: Record<LhIconName, string> = {
${svgLines.join('\n')}
}

/** ASCII base64 表（小程序无 btoa；图标源已校验全 ASCII，无需 UTF-8 编码层） */
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function toBase64(ascii: string): string {
  let out = ''
  for (let i = 0; i < ascii.length; i += 3) {
    const a = ascii.charCodeAt(i)
    const b = i + 1 < ascii.length ? ascii.charCodeAt(i + 1) : -1
    const c = i + 2 < ascii.length ? ascii.charCodeAt(i + 2) : -1
    out += B64[a >> 2]
    out += B64[((a & 3) << 4) | (b < 0 ? 0 : b >> 4)]
    out += b < 0 ? '=' : B64[((b & 15) << 2) | (c < 0 ? 0 : c >> 6)]
    out += c < 0 ? '=' : B64[c & 63]
  }
  return out
}

/** 同 (图标, tone, 主题) 在列表里高频复用，缓存避免重复编码 */
const SRC_CACHE: Record<string, string> = {}

/**
 * 取图标的 data URI。
 * @param name  LhIconName
 * @param tone  语义描边色，缺省 ink
 * @param theme 明暗，缺省 light（调用方按 lhEffectiveTheme 传入）
 */
export function lhIconSrc(name: LhIconName, tone: LhIconTone = 'ink', theme: LhIconTheme = 'light'): string {
  const svg = LH_ICON_SVG[name]
  if (!svg) return ''
  const key = name + '|' + tone + '|' + theme
  const hit = SRC_CACHE[key]
  if (hit) return hit
  const palette = LH_ICON_TONE_COLORS[tone] || LH_ICON_TONE_COLORS.ink
  const colored = svg.split('currentColor').join(palette[theme])
  const uri = 'data:image/svg+xml;base64,' + toBase64(colored)
  SRC_CACHE[key] = uri
  return uri
}
`
  fs.writeFileSync(path.resolve(__dirname, '../utils/icons.ts'), ts, 'utf8')
  console.log(
    'utils/icons.ts 已生成：' +
      names.length +
      ' 枚图标（单份 SVG）x ' +
      Object.keys(TONES).length +
      ' tone x 2 主题，运行期烘焙',
  )
}

emit()

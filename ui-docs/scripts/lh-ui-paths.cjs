/**
 * ui-docs 核心模块 · 脚本共享布局识别
 *
 * 模块脚本要能在两种布局下原地运行（一份代码、两个壳）：
 *   · wxapp 仓（真源）：脚本在 <shell>/ui-docs/scripts/，模块在 <shell>/ui-docs/
 *   · 风默宿主（同步副本）：脚本在 <shell>/scripts/，模块在 <shell>/lh-ui/
 *
 * 约定：
 *   SHELL_ROOT  脚本目录上两级（两种布局都是 <shell>）
 *   MODULE_DIR  'ui-docs'（真源）或 'lh-ui'（宿主同步副本），按 manifest 存在性识别
 *   mRel(p)     把 manifest 里的模块路径（约定前缀 'lh-ui/'，即模块在壳里的
 *               摆放身份）映射为当前布局下的真实工程相对路径
 *   APP_JSON    候选 ['app.json', 'miniprogram/app.json'] 中含有本模块
 *               subpackageRoot 的那一个（风默在前者，wxapp demo 壳在后者）
 *
 * 同步链路：宿主侧 scripts/ 下的这些脚本是同步产物（check:lh-ui-sync 比对），
 * 改动请回 ui-docs/scripts/ 真源改完跑 sync。
 */

'use strict'

const fs = require('fs')
const path = require('path')

const SCRIPTS_DIR = __dirname
/** wxapp 真源：脚本在 <shell>/ui-docs/scripts/（上两级是壳根）；风默宿主：脚本在
 *  <shell>/scripts/（上一级是壳根）。按 manifest 存在性探测两种布局 */
const UP_ONE = path.resolve(SCRIPTS_DIR, '..')
const UP_TWO = path.resolve(SCRIPTS_DIR, '../..')
const SHELL_ROOT = fs.existsSync(path.join(UP_ONE, 'ui-docs/manifest.json')) ||
  fs.existsSync(path.join(UP_ONE, 'lh-ui/manifest.json'))
  ? UP_ONE
  : fs.existsSync(path.join(UP_TWO, 'ui-docs/manifest.json')) ||
      fs.existsSync(path.join(UP_TWO, 'lh-ui/manifest.json'))
    ? UP_TWO
    : UP_ONE

const MODULE_DIR = fs.existsSync(path.join(SHELL_ROOT, 'ui-docs/manifest.json'))
  ? 'ui-docs'
  : 'lh-ui'

/** manifest 内的模块路径前缀（模块在壳里的摆放身份，两端同为 'lh-ui'） */
const MODULE_IDENTITY = 'lh-ui'

/** manifest 路径 → 当前布局工程相对路径 */
function mRel(p) {
  if (p === MODULE_IDENTITY) return MODULE_DIR
  const prefix = MODULE_IDENTITY + '/'
  return p.startsWith(prefix) ? MODULE_DIR + '/' + p.slice(prefix.length) : p
}

function readShell(rel) {
  return fs.readFileSync(path.join(SHELL_ROOT, rel), 'utf8')
}
function existsShell(rel) {
  return fs.existsSync(path.join(SHELL_ROOT, rel))
}

/** 找到含本模块 subpackageRoot 的 app.json（风默 / wxapp demo 壳两候选） */
function findAppJson(subpackageRoot) {
  for (const cand of ['app.json', 'miniprogram/app.json']) {
    if (!existsShell(cand)) continue
    try {
      const json = JSON.parse(readShell(cand))
      const subs = json.subPackages || []
      if (subs.some((s) => s.root === subpackageRoot)) return cand
    } catch {
      /* 非法 json 跳过 */
    }
  }
  return null
}

module.exports = {
  SCRIPTS_DIR,
  SHELL_ROOT,
  MODULE_DIR,
  MODULE_IDENTITY,
  mRel,
  readShell,
  existsShell,
  findAppJson,
}

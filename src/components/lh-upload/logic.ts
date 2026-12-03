/**
 * lh-upload 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Upload props 对齐（端内可行子集）：multiple /
 * disabled / accept / maxSize / maxCount。事件 change / success / error /
 * remove。share 的 normalizeUploadAccept / isFileRejected / exceedsMaxSize /
 * exceedsMaxCount / createUploadUid / formatFileSize / patchUploadFile /
 * removeUploadFile / getUploadClassNames / getUploadFileClassNames 是真源。
 *
 * 【端内机制】
 * - 选择走 wx.chooseMedia（存在性守卫，2.10+）→ chooseImage / chooseVideo
 *   回退；accept 归一到 image / video / 媒体类型（MP 无任意文件选择能力，
 *   非媒体规则映射后由 share isFileRejected 兜底拒绝）
 * - 上传走 wx.uploadFile（multipart，只收临时路径；目标域名须在平台
 *   uploadFile 合法域名白名单）。request 函数 prop 无法跨 properties 传递
 *   （WXML 数据绑定只支持简单数据），改为 action / name / header /
 *   form-data 声明式 props 驱动内置上传；不传 action 时 emit change 由
 *   使用方自行上传（uniapp 端 request prop 的端内降级，登记于 docs）
 * - 进度由 wx.uploadFile 的 onProgressUpdate 回调驱动
 *
 * 【端内降级登记】
 * - drag 拖放不接入（MP 无 HTML5 拖放）
 * - request 函数 prop 不接入（数据绑定不支持函数）
 * - 文案暂为固定中文（同 pagination 口径，locale 通路接入后回填）
 */
import {
  createUploadUid,
  exceedsMaxCount,
  exceedsMaxSize,
  formatFileSize as formatFileSizeCore,
  getUploadClassNames,
  getUploadDropzoneAria,
  getUploadFileAria,
  getUploadFileClassNames,
  isFileRejected,
  LH_UPLOAD_MAX_SIZE,
  normalizeUploadAccept,
  patchUploadFile,
  removeUploadFile,
} from '@lh-ui/share/lib/core/upload/logic'
import type { LhUploadFile, LhUploadFileStatus } from '@lh-ui/share/lib/core/upload/types'
import { getLhText } from '../../utils/locale'

/** 端内文件句柄：选择 API 返回的临时文件（MP 无 File 对象） */
export interface LhWxFile {
  /** 临时文件路径（wxfile://） */
  path: string
  /** 文件名（底层不返回时由路径派生） */
  name: string
  /** 字节大小（部分 API 不返回，0 表示未知） */
  size: number
  /** MIME（底层不返回，由扩展名推断） */
  type: string
}

/** 上传文件项（端内在 share 契约上追加临时路径） */
export type LhWxUploadFile = LhUploadFile & { path: string }

/** upload 组件的属性 */
export interface LhUploadProps {
  /** 多选 */
  multiple: boolean
  /** 禁用 */
  disabled: boolean
  /** 接受的文件类型（'.png' / 'image/*' / 'image/png'） */
  accept: string[]
  /** 大小上限（字节，默认 5MB） */
  maxSize: number
  /** 数量上限（0 不限） */
  maxCount: number
  /** 上传地址（为空时只 emit change，由使用方自行上传） */
  action: string
  /** 文件表单字段名 */
  name: string
  /** 额外请求头 */
  header: Record<string, string> | null
  /** 额外表单字段 */
  formData: Record<string, string> | null
}

/** 默认值与 plus / uniapp 的 withDefaults 一致（端内可行子集） */
export const LH_UPLOAD_DEFAULTS: LhUploadProps = {
  multiple: false,
  disabled: false,
  accept: [],
  maxSize: LH_UPLOAD_MAX_SIZE,
  maxCount: 0,
  action: '',
  name: 'file',
  header: null,
  formData: null,
}

/** 容器 class 列表（share getUploadClassNames 真源） */
export function getUploadClasses(props: LhUploadProps): string[] {
  return getUploadClassNames({ dragOver: false, disabled: props.disabled })
}

/** 文件项 class 列表（share getUploadFileClassNames 真源） */
export function getUploadFileClasses(status: LhUploadFileStatus): string[] {
  return getUploadFileClassNames(status)
}

/** 文件大小展示（share formatFileSize 真源） */
export function formatFileSize(bytes: number): string {
  return formatFileSizeCore(bytes)
}

/** accept 归一（share normalizeUploadAccept 真源） */
export function normalizeAccept(accept: string | string[] | null | undefined): string[] {
  return normalizeUploadAccept(accept)
}

/** 校验：文件是否被 accept 拒绝（share isFileRejected 真源） */
export function isFileRejectedByAccept(
  file: { name: string; type: string },
  accept: string[],
): boolean {
  return isFileRejected(file, accept)
}

/** 校验：超出大小（share exceedsMaxSize 真源，端内选择产物按结构传入） */
export function isFileSizeExceeded(size: number, maxSize: number): boolean {
  return exceedsMaxSize({ size } as File, maxSize)
}

/** 校验：超出数量（share exceedsMaxCount 真源） */
export function isCountExceeded(current: number, limit: number): boolean {
  return exceedsMaxCount(current, limit)
}

/** 更新文件项（share patchUploadFile 真源） */
export function patchFile(
  files: LhWxUploadFile[],
  uid: string,
  patch: Partial<LhWxUploadFile>,
): LhWxUploadFile[] {
  return patchUploadFile(files, uid, patch) as LhWxUploadFile[]
}

/** 移除文件项（share removeUploadFile 真源） */
export function removeFile(files: LhWxUploadFile[], uid: string): LhWxUploadFile[] {
  return removeUploadFile(files, uid) as LhWxUploadFile[]
}

/** 生成 uid（share createUploadUid 真源） */
export function createUid(): string {
  return createUploadUid()
}

/** 图片扩展名（accept 归一与 MIME 推断共用） */
const LH_IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.svg']
/** 视频扩展名 */
const LH_VIDEO_EXTS = ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.m4v', '.3gp']
/** 扩展名 → MIME 映射（选择 API 不返回 MIME，统一由此推断） */
const LH_MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.avi': 'video/x-msvideo',
  '.mkv': 'video/x-matroska',
  '.webm': 'video/webm',
  '.m4v': 'video/mp4',
  '.3gp': 'video/3gpp',
}

/** 由文件名扩展名推断 MIME（未知扩展名回退 application/octet-stream） */
export function inferMimeType(name: string): string {
  const dot = name.lastIndexOf('.')
  if (dot < 0) return 'application/octet-stream'
  return LH_MIME_BY_EXT[name.slice(dot).toLowerCase()] ?? 'application/octet-stream'
}

type LhChooseKind = 'image' | 'video' | 'media'

/** accept 归一到媒体类型（MP 的选择 API 只认 image / video） */
export function classifyAccept(accept: string[]): LhChooseKind {
  if (accept.length === 0) return 'media'
  let image = false
  let video = false
  for (const rule of accept) {
    const r = rule.toLowerCase().trim()
    if (r.startsWith('image/') || LH_IMAGE_EXTS.includes(r)) image = true
    if (r.startsWith('video/') || LH_VIDEO_EXTS.includes(r)) video = true
  }
  if (image && video) return 'media'
  if (video) return 'video'
  return 'image'
}

/** 由临时路径派生文件名（去查询串 / 哈希、取最后一段目录） */
function deriveFileName(path: string): string {
  const clean = path.split('?')[0].split('#')[0]
  const segs = clean.split(/[\\/]/)
  return segs[segs.length - 1] || 'file'
}

/** 底层选择 API 的数量上限（微信 chooseMedia count 封顶 99） */
const LH_WX_CHOOSE_MAX_COUNT = 99

/** 是否存在 wx 运行时 */
function hasWxRuntime(): boolean {
  return typeof wx !== 'undefined' && typeof wx.chooseImage === 'function'
}

/**
 * 拉起原生文件选择（Promise 接口）。
 *
 * - 图片类 → chooseMedia（可用时，mediaType ['image']）否则 chooseImage
 * - 视频类 → chooseMedia（可用时，mediaType ['video']）否则 chooseVideo
 * - 混合 / 不限 → chooseMedia（可用时，mediaType ['image', 'video']）
 *
 * @throws Error 底层 API 不存在 / 用户取消（errMsg 含 cancel）/ 调用失败
 */
export function chooseWxFiles(options: {
  accept?: string[]
  multiple?: boolean
  maxCount?: number
}): Promise<LhWxFile[]> {
  if (!hasWxRuntime()) {
    return Promise.reject(new Error('当前运行时不支持 wx.chooseImage / wx.chooseMedia，无法选择文件'))
  }
  const kind = classifyAccept(options.accept ?? [])
  const multiple = options.multiple ?? false
  const limit = (options.maxCount ?? 0) > 0 ? (options.maxCount as number) : LH_WX_CHOOSE_MAX_COUNT
  const count = multiple ? Math.min(limit, LH_WX_CHOOSE_MAX_COUNT) : 1

  const chooseMedia = typeof wx.chooseMedia === 'function' ? wx.chooseMedia : undefined
  const chooseImage = typeof wx.chooseImage === 'function' ? wx.chooseImage : undefined
  const chooseVideo = typeof wx.chooseVideo === 'function' ? wx.chooseVideo : undefined

  if (kind === 'video' && !chooseMedia && !chooseVideo) {
    return Promise.reject(new Error('当前端不支持 wx.chooseVideo / wx.chooseMedia，无法选择视频'))
  }
  if (kind !== 'video' && !chooseMedia && !chooseImage) {
    return Promise.reject(new Error('当前端不支持 wx.chooseImage / wx.chooseMedia，无法选择文件'))
  }

  return new Promise<LhWxFile[]>((resolve, reject) => {
    const fail = (reason: { errMsg?: string }) =>
      reject(new Error(reason?.errMsg ?? '选择失败'))
    const toFile = (entry: {
      path?: string
      tempFilePath?: string
      size?: number
    }): LhWxFile | null => {
      const path = entry.path ?? entry.tempFilePath
      if (!path) return null
      const name = deriveFileName(path)
      return { path, name, size: entry.size ?? 0, type: inferMimeType(name) }
    }
    const done = (entries: Array<{ path?: string; tempFilePath?: string; size?: number }>) =>
      resolve(entries.map(toFile).filter((file): file is LhWxFile => file !== null))

    if (chooseMedia) {
      const mediaType: Array<'image' | 'video'> =
        kind === 'media' ? ['image', 'video'] : kind === 'video' ? ['video'] : ['image']
      chooseMedia({
        count,
        mediaType,
        sourceType: ['album', 'camera'],
        success: (result) => done(result.tempFiles),
        fail,
      })
      return
    }

    if (kind === 'video' && chooseVideo) {
      chooseVideo({
        sourceType: ['album', 'camera'],
        success: (result) => done([{ tempFilePath: result.tempFilePath, size: result.size }]),
        fail,
      })
      return
    }

    if (!chooseImage) {
      reject(new Error('当前运行时不支持 chooseImage，无法拉起文件选择'))
      return
    }
    chooseImage({
      count,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (result) => done(result.tempFiles),
      fail,
    })
  })
}

/** 用户取消选择不算错误（errMsg 含 cancel） */
export function isChooseCancelled(reason: unknown): boolean {
  const message = reason instanceof Error ? reason.message : String(reason)
  return /cancel/i.test(message)
}

/** 服务端响应归一：JSON 且含字符串 url 时取出，其余整体作 data 透传 */
function parseUploadResult(raw: string): { url?: string; data?: string } {
  const data = String(raw ?? '')
  try {
    const parsed = JSON.parse(data)
    if (parsed && typeof parsed === 'object' && typeof parsed.url === 'string') {
      return { url: parsed.url, data }
    }
  } catch {
    // 非 JSON 响应：交给使用方按 data 自行解析
  }
  return { data }
}

/**
 * 端内上传：wx.uploadFile（multipart，只接收临时路径）。
 * action 为空时由组件层自行跳过（emit change 交使用方上传）。
 */
export function uploadWxFile(
  action: string,
  file: LhWxFile,
  config: { name?: string; header?: Record<string, string> | null; formData?: Record<string, string> | null },
  onProgress?: (percent: number) => void,
): Promise<{ url?: string; data?: string }> {
  if (typeof wx === 'undefined' || typeof wx.uploadFile !== 'function') {
    return Promise.reject(new Error('当前端不支持 wx.uploadFile'))
  }
  return new Promise<{ url?: string; data?: string }>((resolve, reject) => {
    const fail = (reason: { errMsg?: string }) =>
      reject(new Error(reason?.errMsg ?? '上传失败'))
    const task = wx.uploadFile({
      url: action,
      filePath: file.path,
      name: config.name ?? 'file',
      header: config.header ?? undefined,
      formData: config.formData ?? undefined,
      success: (result) => {
        const statusCode = result.statusCode ?? 0
        if (statusCode >= 200 && statusCode < 300) {
          resolve(parseUploadResult(result.data ?? ''))
        } else {
          reject(new Error(`上传失败：HTTP ${statusCode}`))
        }
      },
      fail,
    })
    task?.onProgressUpdate?.((progress) => {
      onProgress?.(progress.progress)
    })
  })
}

/** 触发区文案 */
export function getTriggerHint(props: LhUploadProps): string {
  if (props.disabled) return '禁用'
  if (props.maxCount > 0) return `上传文件（最多 ${props.maxCount} 个）`
  return '上传文件'
}

/**
 * 触发区的 aria 属性包（share getUploadDropzoneAria 真源展平）：
 * role="button" + aria-disabled（禁用时）
 */
export interface LhUploadTriggerAria {
  role: string
  disabled: boolean
}

export function getUploadTriggerAriaAttrs(disabled: boolean): LhUploadTriggerAria {
  const aria = getUploadDropzoneAria(disabled)
  return {
    role: typeof aria.role === 'string' ? String(aria.role) : 'button',
    disabled: aria['aria-disabled'] === true,
  }
}

/** 文件状态描述元素 id（与 share getUploadFileAria 的 aria-describedby 配对） */
export function getUploadFileStatusId(uid: string): string {
  return `lh-upload-status-${uid}`
}

/**
 * 文件项的 aria 属性包（share getUploadFileAria 真源展平）：
 * aria-describedby 指向状态描述元素（上传中进度 / 成功 / 失败文案，
 * 由模板渲染并绑定其 id）
 */
export interface LhUploadFileAria {
  describedby: string
}

export function getUploadFileAriaAttrs(statusId: string): LhUploadFileAria {
  const aria = getUploadFileAria(statusId)
  return {
    describedby:
      typeof aria['aria-describedby'] === 'string' ? String(aria['aria-describedby']) : '',
  }
}

/** 移除按钮可达名称（share locales upload.remove 真源） */
export function getUploadRemoveLabel(): string {
  return getLhText('upload.remove', '移除')
}

/** 文件列表可达名称（share locales upload.list 真源） */
export function getUploadListLabel(): string {
  return getLhText('upload.list', '文件列表')
}

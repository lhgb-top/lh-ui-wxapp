/**
 * 微信小程序运行时全局声明
 *
 * `Component` 是小程序运行时注入的全局构造器，本仓 tsconfig 直接编译组件源
 * （不依赖任何第三方小程序类型包，零依赖约束），在此声明其全局类型即可。
 * 本文件**不得**出现顶层 import / export（否则退化为模块，声明不再全局可见）。
 */

declare function Component(options: import('./wx').WxComponentOptions): void

/**
 * 小程序运行时注入的全局 `wx` API 对象：只声明本仓组件实际用到的 API 子集
 * （零依赖约束，不引入小程序类型包）。
 */
declare const wx: {
  /** 图片预览（lh-image 的 preview 能力；lh-image-preview 薄壳需要 success / fail 回调） */
  previewImage(options: {
    urls: string[]
    current?: string
    success?: () => void
    fail?: (result: { errMsg?: string }) => void
    complete?: () => void
  }): void
  /** 页面滚动到指定位置（affix / anchor / backtop 的滚动命令兜底） */
  pageScrollTo(options: { scrollTop?: number; selector?: string; duration?: number }): void
  /** 页面跳转（breadcrumb-item 的 to 链接，url 为 / 开头页面路径） */
  navigateTo(options: { url: string }): void
  /** 创建页面级 SelectorQuery（root-portal 内节点的页面范围度量兜底） */
  createSelectorQuery(): WxSelectorQuery
  /** 窗口信息（视口度量，基础库 2.20+） */
  getWindowInfo(): { windowWidth: number; windowHeight: number; pixelRatio: number }
  /** 系统/基础库信息（旧基础库兜底，pixelRatio 为 dpr 回退取值） */
  getSystemInfoSync(): { windowWidth: number; windowHeight: number; pixelRatio?: number; SDKVersion?: string }
  /** 应用基础信息（基础库版本判定，root-portal 支持度回退用） */
  getAppBaseInfo(): { SDKVersion?: string }
  /** 下一帧回调（基础库 2.7+；滚动事件的帧级合并去抖用） */
  nextTick(callback: () => void): void
  /** 写入剪贴板（lh-text 的 copyable 按钮；data 为待写入文本） */
  setClipboardData(options: { data: string; success?: () => void; fail?: () => void }): void
  /** 图片视频混合选择（基础库 2.10+，lh-upload 优先走此 API） */
  chooseMedia(options: {
    count?: number
    mediaType?: Array<'image' | 'video'>
    sourceType?: Array<'album' | 'camera'>
    camera?: 'back' | 'front'
    success?: (result: {
      tempFiles: Array<{ tempFilePath: string; size?: number; fileType?: 'image' | 'video' }>
      type: 'image' | 'video' | 'mix'
    }) => void
    fail?: (result: { errMsg?: string }) => void
  }): void
  /** 图片选择（旧基础库回退） */
  chooseImage(options: {
    count?: number
    sizeType?: Array<'original' | 'compressed'>
    sourceType?: Array<'album' | 'camera'>
    success?: (result: { tempFiles: Array<{ path?: string; tempFilePath?: string; size?: number }> }) => void
    fail?: (result: { errMsg?: string }) => void
  }): void
  /** 视频选择（旧基础库回退） */
  chooseVideo(options: {
    sourceType?: Array<'album' | 'camera'>
    success?: (result: { tempFilePath: string; size?: number }) => void
    fail?: (result: { errMsg?: string }) => void
  }): void
  /** canvas 2d 导出临时图片（lh-signature 的 toDataURL；canvas 2d 节点旁路导出） */
  canvasToTempFilePath(options: {
    canvas?: WxCanvasNode
    x?: number
    y?: number
    width?: number
    height?: number
    destWidth?: number
    destHeight?: number
    fileType?: 'png' | 'jpg'
    quality?: number
    success?: (result: { tempFilePath: string }) => void
    fail?: (result: { errMsg?: string }) => void
    complete?: () => void
  }): void
  /** 文件上传（multipart，只接收临时文件路径；目标域名须在平台 uploadFile 白名单） */
  uploadFile(options: {
    url: string
    filePath: string
    name?: string
    header?: Record<string, string>
    formData?: Record<string, string>
    success?: (result: { statusCode?: number; data?: string }) => void
    fail?: (result: { errMsg?: string }) => void
  }): { onProgressUpdate?(callback: (result: { progress: number }) => void): void; abort?(): void } | void
}

/** SelectorQuery 最小形态声明（本仓只用 select + boundingClientRect） */
interface WxSelectorQuery {
  select(selector: string): WxSelectorQuery
  selectAll(selector?: string): WxSelectorQuery
  boundingClientRect(callback: (rect: WxRect | WxRect[] | null) => void): WxSelectorQuery
  /** 节点信息查询（canvas type=2d 的节点对象 / 尺寸 / 计算样式；lh-chart 用；dataset 供 lh-index-bar 锚点取索引键） */
  fields(
    fields: {
      node?: boolean
      size?: boolean
      rect?: boolean
      dataset?: boolean
      computedStyle?: string[]
    },
    callback?: (res: Array<WxNodeFields & Record<string, unknown>> | null) => void,
  ): WxSelectorQuery
  /** 框架查询执行入口（度量结果经 boundingClientRect 回调返回） */
  exec(): WxSelectorQuery
}

interface WxRect {
  top?: number
  left?: number
  width?: number
  height?: number
  right?: number
  bottom?: number
}

/** SelectorQuery fields() 结果项（node=true 时返回 canvas 节点对象） */
interface WxNodeFields {
  /** canvas 节点对象（type="2d" 时经 fields({node:true}) 获取） */
  node?: WxCanvasNode
  width?: number
  height?: number
  top?: number
  left?: number
  right?: number
  bottom?: number
}

/** canvas 2d 节点（标准 2D 接口子集；dpr 缩放后 ctx 坐标即逻辑像素） */
interface WxCanvasNode {
  width: number
  height: number
  getContext(type: '2d'): WxCanvasContext2D
  /** 由 path 字符串创建 Path2D（`new Path2D()` 在小程序运行时被禁用） */
  createPath2D?(path: string): Path2D
  requestAnimationFrame(callback: () => void): number
  cancelAnimationFrame(requestId: number): void
}

/** canvas 2d 上下文（本仓实际用到的标准 API 子集） */
interface WxCanvasContext2D {
  fillStyle: string | CanvasGradient
  strokeStyle: string | CanvasGradient
  lineWidth: number
  font: string
  textAlign: string
  textBaseline: string
  globalAlpha: number
  lineCap: string
  lineJoin: string
  lineDashOffset: number
  /** 合成模式（share 签名绘制按橡皮擦笔画切换 destination-out / source-over） */
  globalCompositeOperation: string
  scale(x: number, y: number): void
  /** 保存绘图状态（share core 绘制函数在 save/restore 对内设置描边样式） */
  save(): void
  /** 恢复最近的 save 状态 */
  restore(): void
  /** 矩形填充（share drawQrcodeToCanvas 的底色铺面与逐模块绘制消费） */
  fillRect(x: number, y: number, width: number, height: number): void
  /** 线性渐变（share drawCircleArc 的渐变色组消费） */
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): CanvasGradient
  clearRect(x: number, y: number, width: number, height: number): void
  beginPath(): void
  closePath(): void
  moveTo(x: number, y: number): void
  lineTo(x: number, y: number): void
  /** 二次贝塞尔曲线（share 签名平滑笔迹 drawSmoothSegment / drawStroke 消费） */
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, anticlockwise?: boolean): void
  fill(path?: Path2D): void
  stroke(path?: Path2D): void
  setLineDash(segments: number[]): void
}

/** canvas Path2D（SVG path 字符串构造，与 web 端 SVG path 同源；node 测试环境由 stub 提供） */
declare class Path2D {
  constructor(path: string)
}

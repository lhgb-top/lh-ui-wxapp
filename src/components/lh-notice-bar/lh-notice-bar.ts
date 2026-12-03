/**
 * lh-notice-bar —— 微信小程序原生 NoticeBar 公告栏（新组件族批次 4）
 *
 * 【形态】跑马灯播报：左侧通告图标（可选）+ 溢出隐藏的视口 + 滚动内容
 * （share BEM：lh-notice-bar__icon / __viewport / __content / __close）+
 * 右侧关闭按钮（closeable，点击抛 close 后内部隐藏）。类名 / 行序列 /
 * 无障碍标签由 logic 层预算直传模板。
 *
 * 【滚动】MP 端 **setData 驱动**（web 端走 CSS animation，端内差异登记
 * 于 logic.ts）：ready 后经 SelectorQuery 度量视口宽 / 内容宽 → share
 * shouldRollNotice 判定 → 渲染循环副本（share noticeLoopText）→ 重测
 * 循环总宽 → 首播延迟（delay）后每 TICK_MS 推进 speed × TICK / 1000 px，
 * 偏移到终点回到起点循环。属性变化 / replay 重启滚动前先停表清理。
 *
 * 【契约】事件 close（关闭按钮）/ replay（重播）；滚动几何全部消费
 * share core/notice-bar 纯函数（logic.ts 胶水），组件层只持有定时器与
 * 偏移量（非响应式字段）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  buildNoticeBarLoopText,
  buildNoticeBarScrollGeometry,
  createLhNoticeBarViewState,
} from './logic'
import type { LhNoticeBarScrollGeometry, LhNoticeBarViewState } from './logic'
import type { LhNoticeBarProps } from './types'
import { LH_NOTICE_BAR_DEFAULTS, LH_NOTICE_BAR_TICK_MS } from './types'
import { normalizePropsKeys } from '../../utils/props'
import { measureRect } from '../../utils/measure'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhNoticeBarInstance extends WxComponentInstance {
  readProps(): LhNoticeBarProps
  refresh(): void
  /** 滚动几何（度量后落盘；非响应式字段，不进 setData） */
  geometry: LhNoticeBarScrollGeometry | null
  /** 当前偏移量 px */
  scrollOffset: number
  /** 首播延迟句柄 */
  startTimer: ReturnType<typeof setTimeout> | null
  /** 滚动节拍句柄 */
  tickTimer: ReturnType<typeof setTimeout> | null

  startScroll(): Promise<void>
  stopScroll(): void
  schedulePlay(geometry: LhNoticeBarScrollGeometry): void
  tickLoop(): void
  onClose(): void
}

export function createLhNoticeBarOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      text: { type: String, value: LH_NOTICE_BAR_DEFAULTS.text },
      mode: { type: String, value: LH_NOTICE_BAR_DEFAULTS.mode },
      // type: null：允许数字与 null 透传（缺省走 logic 层默认值归一）
      speed: { type: null, value: LH_NOTICE_BAR_DEFAULTS.speed },
      delay: { type: null, value: LH_NOTICE_BAR_DEFAULTS.delay },
      closeable: { type: Boolean, value: LH_NOTICE_BAR_DEFAULTS.closeable },
      'left-icon': { type: String, value: LH_NOTICE_BAR_DEFAULTS.leftIcon },
    },

    data: {
      classes: [] as string[],
      lines: [] as string[],
      single: false,
      ariaLabel: 'lh-notice-bar',
      // 滚动驱动数据（closed 关闭后整体不渲染）
      closed: false,
      rolling: false,
      loopText: '',
      contentStyle: '',
    },

    lifetimes: {
      attached(this: LhNoticeBarInstance) {
        this.geometry = null
        this.scrollOffset = 0
        this.startTimer = null
        this.tickTimer = null
        this.refresh()
      },
      ready(this: LhNoticeBarInstance) {
        // 度量必须在 ready 之后（attached 阶段节点未布局，量到 null）
        void this.startScroll()
      },
      detached(this: LhNoticeBarInstance) {
        this.stopScroll()
      },
    },

    observers: {
      'text, mode, speed, delay, closeable, left-icon': function (this: LhNoticeBarInstance) {
        this.refresh()
        // 属性变化重启滚动（先停表清理旧定时器与偏移）
        void this.startScroll()
      },
    },

    methods: {
      readProps(this: LhNoticeBarInstance): LhNoticeBarProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          text: (props.text as string) ?? '',
          mode: (props.mode as LhNoticeBarProps['mode']) ?? 'roll',
          speed: (props.speed as number | null) ?? null,
          delay: (props.delay as number | null) ?? null,
          closeable: (props.closeable as boolean) ?? false,
          leftIcon: (props.leftIcon as string) ?? '',
        }
      },

      refresh(this: LhNoticeBarInstance): void {
        const view: LhNoticeBarViewState = createLhNoticeBarViewState(this.readProps())
        this.setData(view)
      },

      /** 度量 → 判定 → 渲染循环副本 → 重测总宽 → 首播延迟后跑马灯 */
      async startScroll(this: LhNoticeBarInstance) {
        this.stopScroll()
        const props = this.readProps()
        const lines = this.data.lines as string[]
        // 多行文案静态堆叠（端内登记口径），仅单行驱动滚动
        if (props.mode !== 'roll' || lines.length !== 1) {
          this.setData({ rolling: false, loopText: '', contentStyle: '' })
          return
        }
        const line = lines[0] as string
        // 度量：视口宽（容器）与内容宽（单副本，循环副本渲染前）
        const viewport = await measureRect(this, '.lh-notice-bar__viewport')
        const content = await measureRect(this, '.lh-notice-bar__content')
        const containerWidth = viewport?.width ?? 0
        const contentWidth = content?.width ?? 0
        const geometry = buildNoticeBarScrollGeometry({
          mode: props.mode,
          contentWidth,
          containerWidth,
          speed: props.speed,
        })
        if (!geometry.rolling) {
          this.setData({ rolling: false, loopText: '', contentStyle: '' })
          return
        }
        // 渲染循环副本（share noticeLoopText：至少两份）后重测总宽，
        // 单轮时长与循环步长按真实副本宽度精确换算
        this.setData({ rolling: true, loopText: buildNoticeBarLoopText(line, contentWidth, containerWidth) })
        const loop = await measureRect(this, '.lh-notice-bar__content')
        const final = buildNoticeBarScrollGeometry({
          mode: props.mode,
          contentWidth,
          containerWidth,
          loopWidth: loop?.width ?? 0,
          speed: props.speed,
        })
        this.geometry = final
        this.schedulePlay(final)
      },

      stopScroll(this: LhNoticeBarInstance): void {
        if (this.startTimer) {
          clearTimeout(this.startTimer)
          this.startTimer = null
        }
        if (this.tickTimer) {
          clearTimeout(this.tickTimer)
          this.tickTimer = null
        }
        this.scrollOffset = 0
        this.geometry = null
      },

      /** 首播延迟（delay，缺省 1000ms）后启动节拍 */
      schedulePlay(this: LhNoticeBarInstance, geometry: LhNoticeBarScrollGeometry) {
        const props = this.readProps()
        const delay =
          typeof props.delay === 'number' && props.delay > 0 ? props.delay : LH_NOTICE_BAR_DEFAULTS.delay
        this.scrollOffset = geometry.startOffset
        this.setData({ contentStyle: `transform: translateX(${geometry.startOffset}px);` })
        if (this.startTimer) clearTimeout(this.startTimer)
        this.startTimer = setTimeout(() => {
          this.startTimer = null
          this.tickLoop()
        }, delay)
      },

      /** 滚动节拍：每 TICK_MS 推进 speed × TICK / 1000 px，到终点回起点循环 */
      tickLoop(this: LhNoticeBarInstance) {
        const props = this.readProps()
        const speed =
          typeof props.speed === 'number' && props.speed > 0 ? props.speed : LH_NOTICE_BAR_DEFAULTS.speed
        const geometry = this.geometry
        if (!geometry || !geometry.rolling) return
        this.scrollOffset -= (speed * LH_NOTICE_BAR_TICK_MS) / 1000
        // 到终点（左沿出场）回到起点（右沿进场）循环
        if (this.scrollOffset <= geometry.endOffset) {
          this.scrollOffset = geometry.startOffset
        }
        this.setData({ contentStyle: `transform: translateX(${this.scrollOffset}px);` })
        if (this.tickTimer) clearTimeout(this.tickTimer)
        this.tickTimer = setTimeout(() => {
          this.tickTimer = null
          this.tickLoop()
        }, LH_NOTICE_BAR_TICK_MS)
      },

      /** 关闭按钮：抛 close 事件并内部隐藏（停止滚动） */
      onClose(this: LhNoticeBarInstance) {
        this.stopScroll()
        this.setData({ closed: true, rolling: false, contentStyle: '' })
        this.triggerEvent('close', {})
      },

      /** 重播（使用方调用）：抛 replay 事件并重新度量启动滚动 */
      replay(this: LhNoticeBarInstance) {
        this.setData({ closed: false })
        this.triggerEvent('replay', {})
        void this.startScroll()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhNoticeBarOptions())
}

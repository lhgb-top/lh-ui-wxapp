/**
 * ui-docs 核心模块 · 词典（简体中文）
 *
 * 模块自包含 i18n：uiDemo 段（文档库框架文案）+ common 段（通用文案子集）。
 * 初版由宿主 i18n/zh-CN.ts 的 uiDemo / common 段剥离而来
 *（ui-docs/scripts/bootstrap-core-i18n.cjs）；此后本文件是模块真源。
 */

export default {
  uiDemo: {
    title: 'UI 组件库',
    subtitle: '自维护原生组件 · 示例与文档',
    intro: '库简介',
    /** 库简介正文：{count} = 组件总数（catalog 现算，不硬编码） */
    introDesc: '自维护原生 UI 组件库，共 {count} 个组件（基础 / 表单 / 反馈三组）。纯 UI、零后端依赖，可整体嵌入其他小程序工程。',
    quickStart: '快速上手',
    quickStartSteps: [
      '页面 json 声明组件：在页面 .json 的 usingComponents 中注册要用的组件',
      '无需额外引入样式：全局令牌由 app.wxss 注入，主题随根容器自动切换',
      '在模板中直接使用组件标签，事件经 triggerEvent 上抛',
      '明暗主题 / 适老档位 / 九种语言自动级联，组件零配置',
    ],
    hostIntegration: '宿主集成',
    hostIntegrationSteps: [
      '本库是纯 UI 模块（lh-ui/manifest.json 契约约束），无后端依赖，可整体拷贝到其他小程序工程',
      '宿主工程按 manifest.json 的 appStyles 引入全局令牌后，调用 openLhDocs() 即可打开文档库',
    ],
    groupBasic: '基础组件',
    groupForm: '表单组件',
    groupFeedback: '反馈组件',
    browseAll: '全部组件',
    demoSection: '示例',
    docSection: '文档',
    compButton: '按钮 Button',
    compIcon: '图标 Icon',
    compTag: '标签 Tag',
    compCard: '卡片 Card',
    compInput: '输入框 Input',
    compCheckbox: '勾选框 Checkbox',
    compEmpty: '空态 Empty',
    compSkeleton: '骨架屏 Skeleton',
    compDialog: '对话框 Dialog',
    compRadio: '单选框 Radio',
    compSwitch: '开关 Switch',
    compBadge: '徽标 Badge',
    compDivider: '分割线 Divider',
    compAvatar: '头像 Avatar',
    compImage: '图片 Image',
    compSpace: '间距 Space',
    /** 组头计数：{count} 个组件 */
    compChip: '筛选芯片 Chip',
    compCell: '列表行 Cell',
    compProgress: '进度条 Progress',
    compSegment: '分段器 Segment',
    compAlert: '警告提示 Alert',
    compSlider: '滑动条 Slider',
    compStatistic: '统计数值 Statistic',
    compCount: '{count} 个组件',
    prevComp: '上一个组件',
    nextComp: '下一个组件',
    expandHint: '展开',
    collapseHint: '收起',
  },
  common: {
    confirm: '确定',
    cancel: '取消',
    loading: '加载中',
    loadMore: '加载更多',
    noMore: '没有更多了',
    retry: '重试',
    empty: '暂无内容',
    networkError: '网络开小差了',
    save: '保存',
    saved: '已保存',
    copy: '复制',
    copyCode: '复制代码',
    copyDone: '已复制',
    back: '返回',
    delete: '删除',
    externalLinkTitle: '在浏览器中打开',
    externalLinkHint: '小程序无法直接打开外部网页，链接已复制，请粘贴到手机浏览器的地址栏打开：',
    close: '关闭',
    clear: '清除',
    justNow: '刚刚',
    minAgo: '{n} 分钟前',
    hourAgo: '{n} 小时前',
    dayAgo: '{n} 天前',
    countWan: '{n}万',
  },
} as const

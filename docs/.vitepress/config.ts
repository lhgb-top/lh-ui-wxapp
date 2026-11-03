/**
 * VitePress 配置（lh-ui-wxapp 文档站，端口 5188）
 *
 * 【家族对齐】结构与 uniapp 仓的 docs/.vitepress/config.ts 同构：
 * base = /lhui/wxapp/（已登记进 build-docs-all / deploy-docs / nginx 矩阵）、
 * cleanUrls: true（产物形态 file，见 docs/部署/nginx-lhui.conf.md）、
 * 备案适配器走家族 sync-beian 管线（docs/.beian/）。
 */
import { defineConfig } from 'vitepress'
import { beianCopyright } from './beian'

const env = process.env
const hostname = env.DOCS_HOSTNAME || 'https://www.lhgb.top'
const base = env.DOCS_BASE || '/lhui/wxapp/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'lh-ui-wxapp',
  description: '微信小程序原生 UI 组件库（Component + WXML/WXSS/WXS，零第三方框架依赖）',
  base,
  cleanUrls: true,
  lastUpdated: true,
  // sitemap：产物输出 sitemap.xml，robots.txt 指向 https://www.lhgb.top/lhui/wxapp/sitemap.xml
  sitemap: {
    hostname: hostname + base,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: `${base}logo.png` }],
    ['link', { rel: 'icon', sizes: '32x32', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { property: 'og:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'twitter:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
  ],
  themeConfig: {
    footer: {
      message: beianCopyright('zh-CN', base),
    },
    nav: [
      { text: '指南', link: '/guide/installation' },
      { text: '组件', link: '/components/button' },
      { text: '服务', link: '/services/message' },
      { text: '家族', link: 'https://www.lhgb.top/lhui/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '安装', link: '/guide/installation' },
            { text: '快速上手', link: '/guide/quickstart' },
            { text: '与 uniapp 的关系', link: '/guide/uniapp-relation' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Tag 标签', link: '/components/tag' },
          ],
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Switch 开关', link: '/components/switch' },
          ],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Dialog 对话框', link: '/components/dialog' },
            { text: 'ConfigProvider 配置', link: '/components/config-provider' },
          ],
        },
      ],
      '/services/': [
        {
          text: '命令式服务',
          items: [
            { text: 'Message 消息提示', link: '/services/message' },
            { text: 'Loading 加载', link: '/services/loading' },
          ],
        },
      ],
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdatedText: '最后更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})

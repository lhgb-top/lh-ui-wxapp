---
'@lh-ui/wxapp': patch
---

补齐 86 个组件页的九语言译本（文档站九语言内容完整里程碑）：
- docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下除既有 segmented 外的全部
  86 个组件页共 688 页，按根级 docs/i18n/glossary.md 术语表与各语言既有
  guide/页面文风翻译；H1 统一取自 docs/.vitepress/data/component-labels.ts
  的九语言标签值，并对既有 segmented.md 的 H1 做了同一性修正；
- 代码块/HTML 模拟块内的意境词（水墨/丹青/青花瓷/松花绿/藤黄/朱砂等）
  按术语表保留中文原词（en/ja/ko/zh-TW）或中文+括注（es/ar/fr/ru），
  `DD天HH:mm:ss.S` 类格式串、API 真实默认值串（`确定`/`取消`/`至` 等）
  逐字保留；`sim-note`、表头、`:::tip` 等按各语言既有体例本地化；
- 至此 87 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。

---
'@lh-ui/wxapp': patch
---

修复 0.1.0 已发组件的模板 BEM 漂移（组件实际渲染无样式，share styles 是唯一真源）：switch 轨道 `__track`/`__thumb`/`__text` → `__core`/`__label`（滑块由 `::after` 绘制）；input `__control` → `__inner`；dialog 遮罩 `__mask` → `__overlay`；checkbox / radio 勾选标记改由 `__box::after` 伪元素绘制（删除无效的 iconfont `__mark` 子节点）；message 宿主图标逻辑修正为 share `getMessageIconName`（info/success/warning/danger 各有语义图标、loading 无图标，此前恰好写反）并移除不存在的 `lh-message__dot` 兜底；loading 宿主删除无样式的 `lh-loading__spinner`/`__icon` 包裹类；dialog 补 `open` 事件（visible false→true 时触发，对齐 uniapp 契约）。

新增 registry 防漂移守卫：`LH_WXAPP_VERSION` 与 package.json version 反向断言；组件 wxml 静态 `lh-*` 类名必须存在于净化产物 wxss（BEM 真源守卫，未来批次自动受益）。`LH_WXAPP_VERSION` 由占位 '0.0.0' 修正为与 package.json 一致。

docs 准确性对齐：dialog（sim 遮罩类名、补 open 事件、z-index 默认值改为「—」）、card（删除虚构的 header 插槽）、layout 家族（补 `extra-class` props 表）、image（sim 错误态由 `--error` 修饰符改为 `__error` 占位元素）、platform（基础库统一 ≥3.5.0、修正 input 行陈述、回填 M-w5 适配矩阵）、icon（iconfont 引入路径改为相对 miniprogram_npm 形态）、9 个组件页补齐 Slots 章节、loading 服务 background 默认值表述精确化。

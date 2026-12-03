---
'@lh-ui/wxapp': minor
---

新增 Countdown 倒计时组件（新组件族批次 3 打样）：墙钟差值驱动（后台切换不漂移），
受控直显（model-value，不自驱动）与非受控自走（time + auto-start）双模式；格式化
令牌 `DD/HH/mm/ss/S`；纯逻辑消费 `@lh-ui/share/lib/core/countdown/logic`
（splitDuration / parseCountdownFormat / formatCountdown / computeRemaining），
样式来自 share `styles/countdown` 净化产物。wxml 逐段渲染（tokenFlags 由 logic 层
预计算，wxml 无分支逻辑）。附 demo 页（app.json 已登记）、docs 页 + 侧边栏条目、
registry 工厂映射；share 重建 lib 后本地联动复测通过（312 tests）。

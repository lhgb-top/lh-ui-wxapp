---
'@lh-ui/wxapp': patch
---

测试深度重构（统一补齐工程质量加固 Track B）：纯测试结构调整，不影响库 API。

- **拆巨石**：`tests/components.spec.ts`（232 例挤在单文件）按组件拆为
  `tests/components/<name>.spec.ts` 共 66 个文件（含 checkbox-radio /
  cascader 各自合并同族 describe），断言一字不改、用例计数不丢；同时把
  原平铺的 21 个新组件 spec 统一收纳进 `tests/components/`（import 相对
  路径相应改写），仓库测试组织变为「tests/components/ 组件按件归属 +
  tests/ 根下仅留 registry / runtime-smoke / services 三件基础设施」。
- **countdown 零覆盖补齐**：新增 `tests/components/countdown.spec.ts`
  共 18 例——logic 层（props 归一 / 逐段渲染 segments+values / DD 取整
  与 HH 取模口径 / S 三位补零 / 负值 NaN 钳制 / 令牌段判定 /
  computeRemaining 墙钟差值）+ Component 调度层（受控 model-value 直显
  与非受控 autoStart 自驱动分流、pause/start 记住剩余、reset 回到 time
  总时长、disabled 门控、millisecond 16ms 帧率、归零 finish 收口、
  detached 摘除 ticker）。
- **抬下限**：原 6-7 例的薄弱件补到 ≥8——carousel 6→9、list 6→8、
  search 6→8、pull-refresh 7→8；新组件族 14 件全部 ≥8（其中 ellipsis 13、
  highlight 19、index-bar 10、watermark 9、circle-progress 24、
  image-preview 27、qrcode 27、signature 30、floating-panel 21）。
- 全仓用例 624 → 651，单测文件 25 → 91。

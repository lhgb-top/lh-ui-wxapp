---
'@lh-ui/wxapp': minor
---

新增反馈与弹层批 4 个组件（M-w8，对齐 share core 契约与 uniapp 粒度）：Drawer（方向/尺寸走 share 真源；进出过渡为阶段类 + setTimeout 状态机，300ms 对齐 share scss 时长；root-portal 承载，遮罩 catchtouchmove 拦截滚动穿透；maskClosable 默认 true 同 uniapp UI 层覆盖）、Popconfirm（语义类型/图标走 share 真源；root-portal 弹层两帧度量 + 遮罩点击关闭但**不发 cancel**；hover/focus 触发降级为点击）、Popover（方位 12 选 + 箭头/宽度控制；matchTriggerWidth 选项为 M-w9 select 铺路）、Tooltip（触发器根 inline-block 收缩防浮偏；点击/长按同一显隐守卫；effect 固定 dark）。

新增 notification 命令式服务（对齐仓内 message / loading 挂载点模式）：`src/notification/` 的 store（listener-set 发布订阅 + 全局 duration/offset 配置 + id 生成与 onClose 回调）+ service（openLhNotification 与 success/info/warning/danger 快捷方法，error 需直传 type）+ `lh-notification-host`（四角分组渲染走 share groupNotificationsByPosition，自动关闭定时器在 host 实例上，detached 时 closeAll 避免滞留）。`LH_WXAPP_HOSTS` 追加 lh-notification-host。

build-styles 增 popconfirm / popover / tooltip 三条 `__mask` 遮罩补丁（同 M-w7 sub-menu/dropdown 口径）与 HOST_SCSS 的 notification 宿主样式映射。

端内差异登记（docs 各页注明）：弹层进出过渡不绑定（MP transitionend 不可靠，drawer 除外）；hover / focus 触发降级点击；显隐延迟仅 H5 hover/focus 生效；popconfirm 遮罩关闭不发 cancel；notification 定时器在 host 实例而非 store（同 message，异于 uniapp）。demo 新增 5 页，docs 新增 5 页（反馈组扩容 + 命令式服务组挂 Notification）。

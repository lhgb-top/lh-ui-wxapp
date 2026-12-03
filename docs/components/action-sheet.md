# ActionSheet 动作面板

底部圆角卡片菜单：`items` 列表（相邻同 `group` 划分一组、禁用、危险色、
二级说明）+ 顶部标题（可选）+ 取消按钮（显式空串隐藏）。显隐受控
（`model-value`，同 dialog 口径）；遮罩走本端 overlay 体系（全屏半透明，
`catchtouchmove` 滚动锁同 dialog）。

> **平台差异（登记）**：遮罩 `.lh-action-sheet__overlay` 为构建期内联
> 补丁（share styles 只画面板本体，遮罩由各端 overlay 体系承载）；
> 进出过渡由 `--visible` 修饰类的 transform 承载（share styles 真源）；
> `cancel-text` 缺省走 share locales（`actionSheet.cancel`，未命中回退
> 「取消」）。

<div class="sim-frame">
  <!-- overlay 类是 fixed 定位，模拟器内降级为局部绝对定位 -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">选择操作</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">拍照</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">从相册选择</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">删除</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">取消</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

`model-value` 受控显隐；选择项抛 `select` + `update:model-value`，
取消按钮抛 `cancel` + `update:model-value`，遮罩点击
（`close-on-click-mask` 门控）抛 `update:model-value`：

```xml
<lh-button type="primary" bind:click="open">打开动作面板</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="选择操作"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '拍照' },
      { name: '从相册选择' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('选择', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('取消')
  },
})
```

## 分组与禁用

相邻同 `group` 的项划为一级（组间分隔线），跨组连续的 `index` 从 0
递增；`disabled` 项置灰不响应；`color: 'danger'` 走危险色：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存图片', group: '操作' },
    { name: '分享', group: '操作' },
    { name: '删除', group: '操作', color: 'danger' },
    { name: '不可点', disabled: true },
  ]}}"
/>
```

## 二级说明与自定义色

`subname` 为次行灰字；`color` 传字面量色值时内联落到文案节点
（`'danger'` 走修饰类）：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存', subname: '保存到本地相册' },
    { name: '置顶', color: '#B87800' },
  ]}}"
/>
```

## 取消按钮

`cancel-text` 缺省渲染「取消」（locales 兜底），显式空串隐藏：

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="退出" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 显隐（受控） | boolean | `false` |
| items | 动作项列表（见下表） | array | `[]` |
| title | 顶部标题 | string | `''` |
| cancel-text | 取消按钮文案（空串隐藏，缺省 locales 兜底「取消」） | string | — |
| close-on-click-mask | 点遮罩关闭 | boolean | `true` |
| safe-area-inset-bottom | 底部安全区留白 | boolean | `true` |

### items 项

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| name | 展示名称 | string |
| subname | 二级说明（次行灰字） | string |
| disabled | 禁用该项（置灰不可点） | boolean |
| color | 文字色（`'danger'` 危险色约定，或字面量色值） | string |
| group | 分组 key（同 key 相邻划分为一组） | string |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| select | 选择动作项（禁用项不抛） | `{ index, item }` |
| cancel | 取消按钮点击 | — |
| update:model-value | 显隐变化（受控通道：选择 / 取消 / 遮罩关闭） | `{ value }` |

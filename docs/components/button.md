# Button 按钮

常用的操作按钮，`<button>` 原生标签保留表单提交与微信开放能力。

> 下面的示例是**内联静态 HTML 模拟器**（与真机渲染存在差异，见各仓 AGENTS.md 的「真验证」要求）。

```html
<div class="sim-frame">
  <button style="margin: 4px; padding: 8px 16px; border-radius: 6px; background: #3a7afe; color: #fff;">
    主要按钮
  </button>
  <button style="margin: 4px; padding: 8px 16px; border-radius: 6px; background: #fff; color: #333;">
    默认按钮
  </button>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>
```

## 基础用法

```xml
<lh-button type="primary">主要按钮</lh-button>
<lh-button type="success">成功</lh-button>
<lh-button type="warning">警告</lh-button>
<lh-button type="danger">危险</lh-button>
```

## 禁用与加载中

```xml
<lh-button disabled>禁用</lh-button>
<lh-button loading>加载中</lh-button>
```

## 块级 / 圆角 / 圆 / 朴素

```xml
<lh-button block>块级按钮</lh-button>
<lh-button round>圆角</lh-button>
<lh-button circle>圆</lh-button>
<lh-button plain>朴素</lh-button>
```

## 微信开放能力

`open-type` 透传给内置 `<button>`（getUserInfo / getPhoneNumber / share 等），回调经
`bind:opentypeevent` 拿到原始 detail：

```xml
<lh-button open-type="getuserinfo" bind:opentypeevent="onOpenType">获取用户信息</lh-button>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 类型（default / primary / success / warning / danger / info） | string | `default` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全局配置或 `medium` |
| plain | 朴素按钮 | boolean | `false` |
| block | 块级布局 | boolean | `false` |
| round | 圆角 | boolean | `false` |
| circle | 圆形 | boolean | `false` |
| loading | 加载中 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| open-type | 微信开放能力（透传内置 button） | string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:click | 点击（禁用 / 加载中不触发） | — |
| bind:opentypeevent | 微信开放能力回调 | 原生事件 detail |

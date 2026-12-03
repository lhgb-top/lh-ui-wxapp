# Form 表单

容器组件：包裹 `lh-form-item` 提供标签对齐 / 校验上下文，校验规则走 share
`validateFormField` 纯函数。表单域联动经 relations 注册表下发，无需
provide/inject。

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名称</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名称</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">数量</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">备注</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">备注</span><input class="lh-input__inner" style="width: 100%;" placeholder="选填"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="名称" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="数量">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">提交</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: '请输入名称', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: '校验通过', icon: 'success' }))
      .catch(() => wx.showToast({ title: '校验失败', icon: 'none' }))
  },
})
```

方法经 `selectComponent` 暴露：`validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 表单数据对象（与 form-item 的 prop 联动校验） | object | `{}` |
| rules | 校验规则（key 为 prop 名） | object | `{}` |
| label-position | 标签位置 `right` / `left` / `top` | string | `right` |
| label-width | 标签宽度（数字转 px） | string \| number | `''` |
| inline | 行内表单 | boolean | `false` |

## 端内降级

- 地位对齐 uniapp：校验全部走 share core 纯函数，本仓零拷贝
- 事件不外发：校验结果由 form-item 的 `__error` 视图承载

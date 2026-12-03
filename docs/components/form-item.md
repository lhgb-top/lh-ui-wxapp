# FormItem 表单项

表单最小单元：标签（含必填星号）+ 内容区 + 错误文案。上下文由父级
`lh-form` 经 relations 下发（标签位置 / 标签样式 / model），自身 `rules`
与 form 级 rules 合并后走 share `validateFormField`。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名称<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名称</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">邮箱<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">邮箱</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">邮箱格式不正确</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="名称" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| prop | 字段名（与 form model / rules 的 key 对应） | string | `''` |
| label | 标签文案 | string | `''` |
| required | 必填星号（未传时按 rules 的 required 推断） | boolean \| string | `''` |
| rules | 本项校验规则（与 form rules 合并，自身优先） | array | `[]` |

## 端内降级

- 错误文案由 form 的 `validate` 广播触发，form-item 自身不提供独立校验入口

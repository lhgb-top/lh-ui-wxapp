# Form 表單

容器元件：包裹 `lh-form-item` 提供標籤對齊 / 驗證上下文，驗證規則走 share
`validateFormField` 純函式。表單域連動經 relations 註冊表下發，無需
provide/inject。

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名稱</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名稱</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">數量</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">備註</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">備註</span><input class="lh-input__inner" style="width: 100%;" placeholder="選填"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

方法經 `selectComponent` 暴露：`validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model | 表單資料物件（與 form-item 的 prop 連動驗證） | object | `{}` |
| rules | 驗證規則（key 為 prop 名） | object | `{}` |
| label-position | 標籤位置 `right` / `left` / `top` | string | `right` |
| label-width | 標籤寬度（數字轉 px） | string \| number | `''` |
| inline | 行內表單 | boolean | `false` |

## 端內降級

- 地位對齊 uniapp：驗證全部走 share core 純函式，本倉零拷貝
- 事件不外發：驗證結果由 form-item 的 `__error` 視圖承載

# FormItem 表單項目

表單最小單元：標籤（含必填星號）+ 內容區 + 錯誤文案。上下文由父級
`lh-form` 經 relations 下發（標籤位置 / 標籤樣式 / model），自身 `rules`
與 form 級 rules 合併後走 share `validateFormField`。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">名稱<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">名稱</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">電子郵件信箱<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">電子郵件信箱</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">電子郵件信箱格式不正確</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="名称" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| prop | 欄位名（與 form model / rules 的 key 對應） | string | `''` |
| label | 標籤文案 | string | `''` |
| required | 必填星號（未傳時按 rules 的 required 推斷） | boolean \| string | `''` |
| rules | 本項驗證規則（與 form rules 合併，自身優先） | array | `[]` |

## 端內降級

- 錯誤文案由 form 的 `validate` 廣播觸發，form-item 自身不提供獨立驗證入口

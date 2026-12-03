# Форма

Контейнерный компонент: оборачивает `lh-form-item`, предоставляя выравнивание меток /
контекст валидации; правила валидации проходят через чистую функцию share
`validateFormField`. Связывание полей формы опускается через реестр relations, без
provide/inject.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Название</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Название</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Количество</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Примечание</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Примечание</span><input class="lh-input__inner" style="width: 100%;" placeholder="Необязательно"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="Название" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="Количество">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">Отправить</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: 'Введите название', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: 'Проверка пройдена', icon: 'success' }))
      .catch(() => wx.showToast({ title: 'Проверка не пройдена', icon: 'none' }))
  },
})
```

Методы доступны через `selectComponent`: `validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model | Объект данных формы (связан с prop в form-item для валидации) | object | `{}` |
| rules | Правила валидации (ключ — имя prop) | object | `{}` |
| label-position | Положение метки `right` / `left` / `top` | string | `right` |
| label-width | Ширина метки (число преобразуется в px) | string \| number | `''` |
| inline | Строчная форма | boolean | `false` |

## Платформенные особенности

- Паритет с uniapp: валидация полностью идёт через чистые функции share core, в этом репозитории копий нет
- События не исходят наружу: результат валидации отражается в представлении `__error` компонента form-item

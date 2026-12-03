# FormItem (элемент формы)

Минимальная единица формы: метка (со звёздочкой обязательности) + область содержимого + текст ошибки. Контекст спускается от родительского
`lh-form` через relations (положение метки / стиль метки / model), собственные `rules`
сливаются с правилами уровня form и проходят через share `validateFormField`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Название<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Название</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Эл. почта<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Эл. почта</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">Некорректный формат эл. почты</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="Название" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| prop | Имя поля (соответствует ключу в model / rules формы) | string | `''` |
| label | Текст метки | string | `''` |
| required | Звёздочка обязательности (если не передано, выводится из required в rules) | boolean \| string | `''` |
| rules | Правила валидации для этого элемента (сливаются с rules формы, приоритет у собственных) | array | `[]` |

## Платформенные особенности

- Текст ошибки инициируется широковещательной рассылкой `validate` формы, у form-item нет самостоятельной точки входа в валидацию

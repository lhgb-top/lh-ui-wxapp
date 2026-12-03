# Formulario

Componente contenedor: envuelve `lh-form-item` para proporcionar alineación de
etiquetas / contexto de validación; las reglas de validación pasan por la función
pura `validateFormField` de share. La conexión de los campos del formulario se
envía mediante el registro de relations, sin provide/inject.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Nombre</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Nombre</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Cantidad</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Notas</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Notas</span><input class="lh-input__inner" style="width: 100%;" placeholder="Opcional"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="Nombre" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="Cantidad">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">Enviar</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: 'Introduce el nombre', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: 'Validación superada', icon: 'success' }))
      .catch(() => wx.showToast({ title: 'Validación fallida', icon: 'none' }))
  },
})
```

Los métodos se exponen mediante `selectComponent`: `validate()` /
`validateField(prop)` / `resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model | Objeto de datos del formulario (validación vinculada con el prop de form-item) | object | `{}` |
| rules | Reglas de validación (la clave es el nombre de la prop) | object | `{}` |
| label-position | Posición de la etiqueta `right` / `left` / `top` | string | `right` |
| label-width | Ancho de la etiqueta (los números se convierten a px) | string \| number | `''` |
| inline | Formulario en línea | boolean | `false` |

## Degradación en este lado

- Alineado con uniapp: la validación pasa íntegramente por las funciones puras
  del núcleo de share, sin copia en este repositorio
- No se emiten eventos: el resultado de la validación lo porta la vista `__error`
  de form-item

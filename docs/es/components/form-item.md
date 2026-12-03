# FormItem (elemento de formulario)

Unidad mínima de formulario: etiqueta (con asterisco de obligatorio) + zona de
contenido + mensaje de error. El contexto lo envía el padre `lh-form` a través
de relations (posición de la etiqueta / estilo de la etiqueta / model); las
`rules` propias se fusionan con las rules de nivel form y pasan por
`validateFormField` de share.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Nombre<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Nombre</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Correo electrónico<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Correo electrónico</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">El formato del correo electrónico no es correcto</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="Nombre" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| prop | Nombre del campo (corresponde a la clave del model / rules de form) | string | `''` |
| label | Texto de la etiqueta | string | `''` |
| required | Asterisco de obligatorio (si no se pasa, se infiere del required de las rules) | boolean \| string | `''` |
| rules | Reglas de validación de este elemento (se fusionan con las rules de form; prevalecen las propias) | array | `[]` |

## Degradación en este lado

- El mensaje de error lo dispara la emisión de `validate` de form; form-item no
  expone una entrada de validación independiente

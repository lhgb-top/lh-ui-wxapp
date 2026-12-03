# Divisor

Línea divisoria que separa contenidos; admite las formas horizontal / vertical y con texto.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Sección 1</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Sección 2</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## Con texto

> Diferencia del extremo: en los extremos vue3 / uniapp el texto se aloja en el slot por defecto; el miniprograma no puede detectar si un slot tiene contenido, por lo que la prop equivalente del extremo es `text` y el contenido del slot se concatena después del texto.

```xml
<lh-divider text="Sección 1"></lh-divider>
<lh-divider text="A la izquierda" label-position="left"></lh-divider>
<lh-divider text="Línea punteada" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| direction | Dirección (horizontal / vertical) | string | `horizontal` |
| dashed | Línea discontinua | boolean | `false` |
| text | Texto (forma equivalente del extremo; véase la nota de diferencia anterior) | string | — |
| label-position | Alineación del texto (left / center / right) | string | `center` |
| border-style | Estilo del borde (dashed / dotted), con prioridad sobre dashed | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido que se añade después del texto de text (el miniprograma no puede detectar el contenido del slot; para el texto principal usa la prop text) |

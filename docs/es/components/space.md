# Espaciado

Mantiene un espaciado uniforme entre los componentes; las posiciones predefinidas se
mapean a los tokens de spacing y también se admiten valores en píxeles.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">A</button>
    <button class="lh-button lh-button--default lh-button--small">B</button>
    <button class="lh-button lh-button--default lh-button--small">C</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Vertical large</button>
    <button class="lh-button lh-button--default lh-button--small">Vertical large</button>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-space size="small">
  <lh-button size="small">Botón 1</lh-button>
  <lh-button size="small">Botón 2</lh-button>
</lh-space>
```

## Vertical y espaciado personalizado

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Primer elemento</lh-button>
  <lh-button>Segundo elemento</lh-button>
</lh-space>

<!-- Número de píxeles / array [horizontal, vertical] (literal directo en WXML, sin necesidad de data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| direction | Dirección de disposición (horizontal / vertical) | string | `horizontal` |
| size | Espaciado: `small` / `medium` / `large` / número de píxeles / [horizontal, vertical] | string / number / number[] | `medium` |
| wrap | Indica si se ajusta la línea (solo en dirección horizontal) | boolean | `true` |
| alignment | Alineación (start / center / end / baseline) | string | `start` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del espaciado (el espaciado se aplica elemento a elemento sobre los nodos hijos) |

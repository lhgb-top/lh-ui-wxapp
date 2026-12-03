# Descripciones

Muestra información de solo lectura agrupada con un diseño de tabla: etiqueta + contenido; admite varias columnas y expansión de columnas.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">Información de la cuenta</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Nombre de usuario</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Rol</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">Mantenedor</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-descriptions
  title="Información de la cuenta"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Nombre de usuario', value: 'lhgb' },
      { label: 'Rol', value: 'Mantenedor' },
      { label: 'Repositorio', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## Con borde

```xml
<lh-descriptions title="Con borde" column="2" border items="{{items}}"></lh-descriptions>
```

Los elementos se normalizan en filas según `span` (1 por defecto, limitado si excede la anchura de columnas); si la última fila no se llena, se rellena automáticamente.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título | string | — |
| column | Número de columnas por fila | number | `3` |
| border | Mostrar el borde | boolean | `false` |
| items | Lista de elementos (`label` / `value` / `span`) | array | `[]` |

## Campos de items

| Campo | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| label | Etiqueta del elemento | string | — |
| value | Contenido del elemento | string / number | — |
| span | Número de columnas que ocupa (1 por defecto, limitado si excede column) | number | — |

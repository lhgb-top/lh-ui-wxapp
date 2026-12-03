# Spinner (indicador giratorio)

Indicador de carga giratorio ligero: anillo de view con border (el lado del mini
programa no dispone de SVG).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-spinner></lh-spinner>
```

## Tamaño

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## Color

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

Si no se pasa `color`, hereda el color del texto (herencia de `currentColor`), de modo
que se puede mezclar con texto.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| size | Tamaño (`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | Color (la cadena vacía hereda el color del texto) | string | — |

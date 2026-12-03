# Contenedor de diseño

Contenedor de esqueleto de página: `lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">Barra superior</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">Área principal</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">Barra inferior</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico (superior - centro - inferior)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>Barra superior</lh-header>
  <lh-main>Área principal</lh-main>
  <lh-footer>Barra inferior</lh-footer>
</lh-layout>
```

## Estructura con barra lateral

```xml
<lh-layout>
  <lh-aside width="80">Barra lateral</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>Barra superior</lh-header>
    <lh-main>Área principal</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| direction | Dirección de disposición (horizontal / vertical; con Aside usar horizontal + anidamiento) | string | `horizontal` |

## Aside Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| width | Ancho de la barra lateral (number se interpreta como px) | number / string | `300` |
| extra-class | Nombre de clase personalizado (escenario de sobrescritura a nivel de página; normalmente basta con `addGlobalClass`) | string | — |

## Header / Main / Footer Props

Los tres componentes contenedores puros comparten las mismas props; las reglas de estilo están en el producto sanitizado de lh-layout y se reutilizan vía `styleIsolation: 'shared'`.

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| extra-class | Nombre de clase personalizado (escenario de sobrescritura a nivel de página; normalmente basta con `addGlobalClass`) | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del contenedor (los cinco componentes son contenedores basados únicamente en slots) |

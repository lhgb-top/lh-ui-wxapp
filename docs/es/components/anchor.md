# Ancla

Salta a una posición determinada dentro de la página.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">Sección uno</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">Sección dos</div></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">Contenido de la sección uno</view>
<view id="section-2">Contenido de la sección dos</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Sección uno' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Al pulsar un ancla: si se pasa `target`, se emite el evento
`update:scrollIntoView` para que quien lo usa lo enlace al `scroll-into-view`
del scroll-view; si no se pasa, `wx.pageScrollTo({ selector })` actúa como
respaldo. Los nodos de ancla están dentro de la página de quien lo usa; la
medición se realiza con SelectorQuery a nivel de página.

## Anidamiento

`items` admite anidamiento mediante `children` (la sangría es automática
según el nivel):

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Lista de anclas (`id` / `title` / `children`) | array | `[]` |
| target | Identificador del scroll-view anclado (si se pasa, se sigue el contrato de eventos) | string | — |
| scroll-top | Inyección de la altura de desplazamiento | number | `0` |
| offset | Desplazamiento superior | number | `0` |
| direction | Dirección de disposición | string | `vertical` |
| smooth | Desplazamiento suave (para el respaldo a nivel de página) | boolean | `true` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio del ancla activa | `{ id }` |
| click | Pulsación del enlace de ancla | `{ id }` |
| update:scrollIntoView | Contrato de posicionamiento de desplazamiento (se enlaza a scroll-into-view) | `{ id }` |

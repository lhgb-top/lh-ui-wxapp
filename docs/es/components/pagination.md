# Paginación

Cuando la cantidad de datos es excesiva, usa la paginación para dividirlos.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## Funciones completas

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

La conmutación del número de elementos corre a cargo de un `picker` integrado (modo selector); la entrada de salto de página usa «borrador de edición + confirm/blur con envío único».

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| total | Número total de elementos | number | `0` |
| page-size | Elementos por página | number | `10` |
| current | Página actual (controlada; se devuelve vía `bind:update:current`) | number | `1` |
| page-sizes | Elementos por página seleccionables | number[] | `[10, 20, 30, 40]` |
| show-total | Mostrar el número total de elementos | boolean | `false` |
| show-size-changer | Mostrar la conmutación del número de elementos | boolean | `false` |
| show-jumper | Mostrar la entrada de salto de página | boolean | `false` |
| simple | Modo compacto | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:current | Cambio de la página actual | `{ value }` |
| change | Cambio de la página actual | `{ current, pageSize }` |
| update:page-size | Cambio de los elementos por página | `{ value }` |
| size-change | Cambio de los elementos por página | `{ pageSize }` |

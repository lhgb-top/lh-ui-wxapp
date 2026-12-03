# Rejilla

Rejilla CSS de 24 columnas: contenedor `lh-row` + columnas `lh-col`.

> Diferencias en este lado: los puntos de corte responsive (xs~xl) no se ofrecen:
> el miniprograma no tiene matchMedia (el lado MP de uniapp también se degrada
> fijamente a xs); `gutter` (espaciado entre columnas) se pospone (el lado
> uniapp lo envía mediante provide/inject, un mecanismo del que carece el
> miniprograma).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Desplazamiento y alineación de columnas

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| justify | Ordenación en el eje principal (start / center / end / space-between / space-around) | string | `start` |
| align | Alineación en el eje transversal (top / middle / bottom) | string | `top` |
| wrap | Si se ajusta a la siguiente línea | boolean | `true` |

## Col Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| span | Número de columnas que ocupa (sistema de 24 columnas; 0 = no ocupa columnas, solo posicionamiento) | number | `24` |
| offset | Número de columnas de desplazamiento a la izquierda | number | `0` |
| push | Número de columnas que se desplaza a la derecha | number | `0` |
| pull | Número de columnas que se desplaza a la izquierda | number | `0` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | En row, el contenido del contenedor de la rejilla; en col, el contenido de la columna (ambos componentes usan el slot predeterminado) |

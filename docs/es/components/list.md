# Lista

Carga automática al llegar al fondo (flujo paginado): soportada por `scroll-view` (`scroll-y` + `lower-threshold` + `bindscrolltolower`); la máquina de estados y la barrera de toque de fondo consumen `@lh-ui/share/lib/core/list/logic`; el indicador de carga integra `lh-spinner`, y los textos de finished / error provienen del paquete de idiomas de share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Paisaje, primera entrada</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Flores y aves, segunda entrada</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Figuras, tercera entrada</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">No hay más entradas</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencia de plataforma (registrada)**: el soporte de desplazamiento es el `scroll-view` renderizado por el propio componente (la prop `height` especifica la altura del contenedor); los escenarios de desplazamiento a nivel de página los impulsa la propia página del consumidor mediante `onReachBottom` (el componente funciona de forma controlada). `empty-text` y el slot empty no surten efecto en este extremo porque el recuento de contenidos es inaccesible (el runtime del miniprograma no ofrece la lista de nodos hijos del slot por defecto); si necesitas un estado vacío, usa `finished` y un `lh-empty` auto-renderizado.

## Uso básico

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Paisaje, primera entrada', 'Flores y aves, segunda entrada'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Datos obtenidos: añadir las entradas y poner loading=false; al terminar, poner finished=true; en caso de fallo, poner error=true
      this.setData({ items: this.data.items.concat(['Figuras, tercera entrada']), loading: false })
    }, 800)
  },
})
```

## Reintento tras fallo

En el estado `error` el pie renderiza «Carga fallida, pulsa para reintentar»; al pulsar, el componente reescribe `update:error` y vuelve a disparar `load` (el consumidor obtiene los datos).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| loading | Cargando (el pie renderiza el slot loading; mientras tanto no se repite el disparo de toque de fondo) | `boolean` | `false` |
| finished | Todo cargado (el pie renderiza «No hay más entradas»; se detiene la escucha de toque de fondo) | `boolean` | `false` |
| error | Carga fallida (el pie renderiza la entrada de reintento; al pulsar se redispara load) | `boolean` | `false` |
| offset | Anticipación del toque de fondo en px (mapea lower-threshold de scroll-view) | `number` | `100` |
| immediate-check | Comprobar una vez inmediatamente tras el montaje (si la primera pantalla llega al fondo, se dispara load directamente) | `boolean` | `true` |
| height | Altura del contenedor de desplazamiento en px (0 = no fijar; queda a cargo del contenedor del consumidor) | `number` | `0` |
| empty-text | Texto del estado vacío (no surte efecto en este extremo; solo se conserva como posición del contrato) | `string` | — |
| aria-label | Nombre de accesibilidad | `string` | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| load | Toque de fondo (o acierto de la comprobación inmediata al montar): el consumidor actualiza loading/finished/error tras obtener los datos | — |
| update:error | Reescritura al pulsar reintento en el estado error (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default (predeterminado) | Contenido de las entradas de la lista |
| loading | Aviso de carga (por defecto `lh-spinner`) |
| finished | Aviso de fin de lista (por defecto «No hay más entradas» desde el paquete de idiomas) |
| error | Aviso de fallo (por defecto «Carga fallida, pulsa para reintentar»; al pulsar se redispara load) |

## Accesibilidad

El nodo raíz lleva `aria-role="feed"`; si no se pasa `aria-label`, la función `getListAria` de share core genera un anuncio de respaldo según el estado (cargando / fin de lista / reintento tras fallo).

# Barra de avisos

Aviso en forma de marquesina: cuando el contenido desborda el contenedor, se desplaza en horizontal (entra por el borde derecho y sale por el izquierdo, en bucle continuo); también se admiten el modo estático y la apilación de varias líneas. El botón de cierre `closeable` lanza `close` y luego el componente se oculta internamente; el método `replay` permite volver a reproducir (lanza `replay` y reinicia la medición y el arranque).

> **Diferencia de plataforma (registrada)**: en el extremo MP el desplazamiento es **dirigido por setData** — el extremo web usa CSS animation / rAF, mientras que este extremo avanza `speed` × 30 / 1000 px cada latido de 30ms; toda la geometría (si hace falta desplazamiento, la duración de una vuelta, el número de copias del texto en bucle) la calculan las funciones puras de share core/notice-bar. **El texto multilínea (separado con `\n`) se apila de forma estática**; el desplazamiento solo se activa en el escenario de una sola línea (el desplazamiento multilínea no tiene sentido de lectura en pantallas estrechas; criterio registrado del extremo).

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">Anuncio del sistema: la familia lh-ui incorpora cinco nuevos miembros de familias de componentes; pruébalos.</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (el desplazamiento es un comportamiento en tiempo de ejecución)</p>

## Uso básico

`text` es el texto del aviso; `mode` por defecto es `roll` (desplazamiento cuando el contenido desborda; velocidad 60px/s, retardo de la primera reproducción 1000ms):

```xml
<lh-notice-bar text="Anuncio del sistema: la familia lh-ui incorpora cinco nuevos miembros de familias de componentes; pruébalos." />
```

## Icono izquierdo y botón de cierre

`left-icon` es el nombre del icono de aviso (nombre del glifo iconfont); `closeable` renderiza el botón de cierre a la derecha; al pulsarlo se lanza `close` y el componente se oculta internamente:

```xml
<lh-notice-bar
  text="Aviso cerrable"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## Modo estático

Con `mode="none"` el contenido se muestra estático (cuando no hay desbordamiento, el modo roll también es estático):

```xml
<lh-notice-bar text="Aviso estático" mode="none" />
```

## Velocidad y retardo de la primera reproducción

`speed` es la velocidad de desplazamiento (px/s); `delay` es el retardo de la primera reproducción (ms):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## Repetición

Tras obtener la instancia del componente con `selectComponent`, llama al método `replay` (lanza el evento `replay` y vuelve a medir e iniciar el desplazamiento):

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('Reproducir de nuevo')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## Texto multilínea

El texto separado con `\n` se apila línea a línea de forma estática (criterio registrado del extremo, sin desplazamiento):

```xml
<lh-notice-bar text="{{'Anuncio, primera línea\nAnuncio, segunda línea'}}" mode="none" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| text | Texto del aviso (cuando es multilínea separado con `\n`, se renderiza línea a línea) | string | `''` |
| mode | Modo de aviso (`roll` marquesina / `none` estático) | string | `'roll'` |
| speed | Velocidad de desplazamiento px/s | number | `60` |
| delay | Retardo de la primera reproducción ms | number | `1000` |
| closeable | Botón de cierre a la derecha | boolean | `false` |
| left-icon | Nombre del icono de aviso izquierdo (nombre del glifo iconfont) | string | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| close | Clic en el botón de cierre (ocultamiento interno) | — |
| replay | Repetición (desencadenada por el método de instancia `replay`) | — |

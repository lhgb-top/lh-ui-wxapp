# Tarjeta

Contenedor de tarjeta que agrega información; admite título, esqueleto de
carga y estado de pulsación.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">Apuntes de paisaje</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">Somos como efímeras en el cielo y la tierra, o una gota en el inmenso mar.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-card title="Apuntes de paisaje">
  <text>Somos como efímeras en el cielo y la tierra, o una gota en el inmenso mar.</text>
</lh-card>
```

## Clicable y slot footer

```xml
<lh-card title="Tarjeta clicable" clickable bind:click="onCardTap">
  <text>Al pulsar toda la tarjeta se emite el evento click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">slot footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## Estado de carga

Con `loading`, el área de contenido se ocupa con un esqueleto de tres líneas
(animación de brillo deslizante de la fuente de estilos share):

```xml
<lh-card title="Cargando" loading></lh-card>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título de la tarjeta (el slot con nombre header permite añadir contenido adicional) | string | — |
| shadow | Momento en que se muestra la sombra (always / hover / never; el miniprograma no tiene hover, el nivel hover se renderiza como always) | string | `always` |
| clickable | Toda la tarjeta es clicable (al pulsar emite click) | boolean | `false` |
| loading | Estado de carga: el área de contenido se ocupa con un esqueleto | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la tarjeta |
| extra | Zona adicional a la derecha de la línea de título (debe combinarse con title) |
| footer | Zona de acciones en la parte inferior de la tarjeta |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:click | Pulsación de toda la tarjeta (solo se emite con clickable) | — |

## Degradación en el dispositivo

- El nivel `shadow=hover` se renderiza como `always` (MP no tiene semántica
  hover; la sombra al pasar el cursor se muestra de forma permanente; coincide
  con el registro de la matriz de capacidades de plataforma de
  `docs/guide/platform.md`); la semántica de teclado no está disponible

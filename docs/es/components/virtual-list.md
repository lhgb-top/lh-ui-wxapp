# Lista virtual

Lista virtual de altura fija: `scroll-view` sostiene la ventana de
desplazamiento + el phantom sostiene la altura total + la ventana se desplaza
con translateY (fuente original share `computeRange`). `item-size` es la altura
fija declarativa (el modo de altura dinámica no está disponible en el lado de la
plataforma; ver Degradación en el dispositivo).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Elemento 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Elemento 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Elemento 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Elemento 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'Elemento de lista ' + (i + 1),
    })),
  },
})
```

El texto del elemento se toma del campo `text` de cada elemento de data
(retrocede a `String(item)`).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Origen de datos (el texto del elemento se toma del campo text; retrocede a String(item)) | array | `[]` |
| height | Altura del contenedor (número en px) | number \| string | `300` |
| item-size | Altura del elemento en modo de altura fija | number | `40` |
| overscan | Número de elementos de sobreexploración | number | `2` |

## Degradación en el dispositivo

- La altura dinámica de `itemSize` no está disponible: las funciones no se
  pueden transmitir a través de properties; el lado de la plataforma solo admite
  la altura fija declarativa `item-size` (MP no dispone de ResizeObserver;
  mismo criterio que la rama MP de uniapp)
- El slot por defecto para la plantilla de elemento personalizada no está
  disponible: MP no dispone de slots con ámbito, por lo que el elemento no puede
  obtener los datos index / item; el texto del elemento pasa por el campo text

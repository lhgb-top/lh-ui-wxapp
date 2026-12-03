# MenuItemGroup (grupo de menú)

Contenedor de grupo de menú (puramente presentacional): título de grupo + lista de elementos de menú del grupo; se usa junto con `lh-menu`; el título se puede definir con la prop `title` o con el slot `title`.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Temática</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">Tinta</div>
    <div style="padding: 8px 16px;">Pintura de colores</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Técnica</div>
    <div style="padding: 8px 16px;">Pincelado fino</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="Temática">
    <lh-menu-item index="ink">Tinta</lh-menu-item>
    <lh-menu-item index="danqing">Pintura de colores</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">Título del slot</view>
    <lh-menu-item index="gongbi">Pincelado fino</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título del grupo (también sirve el slot title) | `string` | `''` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Elementos de menú del grupo (lh-menu-item / lh-sub-menu) |
| title | Título del grupo (prevalece sobre la prop title) |

## Accesibilidad

- El contenedor de lista lleva `aria-role="group"`; el título es un nodo de texto normal

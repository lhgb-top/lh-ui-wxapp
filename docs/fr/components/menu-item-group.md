# MenuItemGroup (groupe de menus)

Conteneur de groupe de menus (purement présentationnel) : titre de groupe + liste des éléments du
groupe, à utiliser conjointement avec `lh-menu` ; le titre est fourni par la prop `title` ou par
le slot `title`.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Thème</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">Encre de Chine</div>
    <div style="padding: 8px 16px;">Danqing</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Technique</div>
    <div style="padding: 8px 16px;">Gongbi</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="Thème">
    <lh-menu-item index="ink">Encre de Chine</lh-menu-item>
    <lh-menu-item index="danqing">Danqing</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">Titre du slot</view>
    <lh-menu-item index="gongbi">Gongbi</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre du groupe (le slot title est également utilisable) | `string` | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Éléments de menu du groupe (lh-menu-item / lh-sub-menu) |
| title | Titre du groupe (remplace la prop title) |

## Accessibilité

- Le conteneur de liste porte `aria-role="group"` ; le titre est un simple nœud de texte

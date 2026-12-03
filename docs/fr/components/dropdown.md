# Menu déroulant

Replie des actions ou un menu au sein d'un menu déroulant.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">Menu déroulant ▾</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">Menu déroulant ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">Action 1</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>Action 2</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>Action 3</lh-dropdown-item>
  </view>
</lh-dropdown>
```

Le slot par défaut porte le déclencheur ; les éléments de menu sont placés dans le slot nommé `menu`. Le menu est porté par `lh-root-portal` (mesure asynchrone sur deux images, alignée sur computePosition de share), et un calque masquant transparent au sein de la page gère la fermeture lors d'un clic à l'extérieur.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## Mode de déclenchement

```xml
<!-- hover / focus sont dégradés en bascule par clic sur cette plateforme -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu est porté par longpress -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| trigger | Mode de déclenchement (`click` / `hover` / `contextmenu`) | string | `click` |
| placement | Position d'apparition (les 12 positions de share) | string | `bottom-start` |
| visible | Affiché ou non (contrôlé, renvoyé via `bind:update:visible`) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| hide-on-click | Fermeture automatique après un clic sur un élément de menu | boolean | `true` |
| popper-class | Nom de classe additionnel de la couche surélevée | string | — |
| max-height | Hauteur maximale du menu | string / number | — |

## Dropdown-item.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| command | Valeur de commande (remontée au clic) | string / number | — |
| disabled | Désactivé | boolean | `false` |
| divided | Afficher un séparateur | boolean | `false` |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:visible | Affichage / masquage | `{ value }` |
| command | Clic sur un élément de menu | `{ command }` |
| visible-change | Affichage / masquage | `{ visible }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |
| menu | Contenu du menu (lh-dropdown-item) |

::: tip Notes de plateforme
Le déclencheur qui sort de la zone visible ne se replie pas automatiquement (pas de canal unifié d'écoute du défilement / des changements de taille) ; les transitions d'entrée et de sortie ne sont pas liées.
:::

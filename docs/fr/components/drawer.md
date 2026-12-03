# Tiroir

Couche surélevée qui glisse depuis le bord de l'écran, destinée aux actions de détail.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">Calque masquant</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">Panneau droit</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button bind:click="open">Ouvrir le tiroir</lh-button>
<lh-drawer model-value="{{visible}}" title="Titre" bind:update:model-value="onClose">
  <view>Contenu du tiroir</view>
  <view slot="footer">Boutons en bas</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` est contrôlé, les changements sont renvoyés via `update:model-value`. Les transitions d'entrée et de sortie sont portées par les classes d'étape + une machine à états fondée sur setTimeout (300 ms, alignée sur les durées du scss de share).

## Direction et taille

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

Direction `right` / `left` / `top` / `bottom` ; la taille correspond à la largeur pour les côtés gauche / droit et à la hauteur pour les côtés haut / bas, une valeur numérique étant convertie en px.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Affiché ou non (contrôlé) | boolean | `false` |
| title | Titre | string | — |
| direction | Direction | string | `right` |
| size | Taille du panneau | string / number | `30%` |
| mask-closable | Fermer au clic sur le calque masquant | boolean | `true` |
| show-close | Afficher le bouton de fermeture | boolean | `true` |
| lock-scroll | Verrouiller la perception du défilement | boolean | `true` |
| close-on-esc | Fermer avec Échap (pas de touche Échap sur cette plateforme, déclaration ignorée) | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Corps du tiroir |
| footer | Bas du panneau |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Affichage / masquage | `{ value }` |
| open | Ouverture (model-value false→true) | — |
| close | Fermeture | `{ reason }` |

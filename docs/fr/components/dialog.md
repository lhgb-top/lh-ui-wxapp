# Boîte de dialogue

Boîte de dialogue modale au niveau de la page avec calque masquant. La perception du défilement est bloquée par interception via `catchtouchmove` (pas de solution fondée sur le DOM en Mini Program).

> Les Mini Programs n'ont pas de touche Échap : `close-on-press-escape` est déclaré et conservé (alignement de l'API) mais n'a aucun effet sur cette plateforme.

<div class="sim-frame">
  <!-- La classe overlay est en positionnement fixed ; dans le simulateur elle est dégradée en positionnement absolu local -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Indication</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">Voulez-vous vraiment supprimer cet enregistrement ?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Annuler</button>
        <button class="lh-button lh-button--primary lh-button--small">Valider</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-button type="primary" bind:click="open">Ouvrir</lh-button>

<lh-dialog visible="{{visible}}" title="Indication" bind:close="onClose">
  <view>Zone de contenu</view>
  <view slot="footer">
    <lh-button bind:click="onClose">Annuler</lh-button>
    <lh-button type="primary" bind:click="onConfirm">Valider</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| visible | Afficher ou non | boolean | `false` |
| title | Titre | string | — |
| width | Largeur (une valeur numérique est complétée par px) | number / string | — |
| top | Décalage par rapport au sommet | string | — |
| lock-scroll | Verrouiller le défilement (calque masquant via catchtouchmove) | boolean | `true` |
| close-on-click-modal | Fermer au clic sur le calque masquant | boolean | `true` |
| close-on-press-escape | Fermer avec Échap (ignoré sur cette plateforme) | boolean | `true` |
| position | Position | string | `center` |
| z-index | Niveau d'empilement (en l'absence de valeur, aucune déclaration n'est émise) | number | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Zone de contenu |
| footer | Zone d'actions (rangée de boutons) |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:open | Ouverture (déclenché lorsque visible passe de false à true) | — |
| bind:close | Fermeture | `{ reason }` (modalClick / close) |

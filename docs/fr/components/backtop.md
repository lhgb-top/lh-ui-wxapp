# Retour en haut

Retour en un geste en haut de la page.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Clic pour revenir en haut : si `target` est fourni, l'événement
`update:scrollTop(0)` est émis afin que l'utilisateur le lie au `scroll-top` du
scroll-view ; à défaut, `wx.pageScrollTo` sert de repli. La transition
d'affichage s'appuie sur des classes d'étape + setTimeout (aucun transitionend
fiable).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| target | Marqueur du scroll-view ancré (fourni → contrat événementiel) | string | — |
| scroll-top | Injection de la hauteur de défilement (pilote l'affichage) | number | `0` |
| visibility-height | Seuil d'affichage | number | `200` |
| right | Distance depuis la droite px | number | `40` |
| bottom | Distance depuis le bas px | number | `40` |
| smooth | Défilement fluide | boolean | `true` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| click | Clic sur le retour en haut | — |
| scrollend | Déclenché avec un debounce de 150 ms après l'arrêt du défilement | `{ scrollTop }` |
| update:scrollTop | Contrat de défilement du retour en haut (à lier à scroll-top) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu personnalisé (flèche vers le haut iconfont par défaut) |

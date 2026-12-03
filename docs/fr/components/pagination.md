# Pagination

Lorsque le volume de données est trop important, la pagination permet de les découper.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## Fonctionnalités complètes

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

Le changement de taille est porté par le `picker` intégré (mode selector) ; la saisie de saut de
page fonctionne par « brouillon de modification + envoi unique sur confirm/blur ».

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| total | Nombre total d'éléments | number | `0` |
| page-size | Nombre d'éléments par page | number | `10` |
| current | Page actuelle (contrôlée, renvoyée via `bind:update:current`) | number | `1` |
| page-sizes | Tailles de page disponibles | number[] | `[10, 20, 30, 40]` |
| show-total | Afficher le nombre total d'éléments | boolean | `false` |
| show-size-changer | Afficher le changement de taille | boolean | `false` |
| show-jumper | Afficher la saisie de saut de page | boolean | `false` |
| simple | Mode épuré | boolean | `false` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:current | Changement de la page actuelle | `{ value }` |
| change | Changement de la page actuelle | `{ current, pageSize }` |
| update:page-size | Changement de la taille de page | `{ value }` |
| size-change | Changement de la taille de page | `{ pageSize }` |

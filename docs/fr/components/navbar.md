# Barre de navigation

Navigation supérieure au niveau de l'application : titre central + actions à gauche / droite (le
texte et l'icône peuvent s'afficher ensemble). Lorsqu'elle est épinglée en haut via `fixed`, un
espace réservé empêche l'affaissement (hauteur de remplacement 44 px, identique au jeton styles).
Les événements `left-click` / `right-click` sont émis par le `catchtap` interne ; la couche
utilisatrice effectue elle-même les actions de navigation telles que `wx.navigateBack` dans le
rappel.

> **Différences entre plateformes (consignées)** : le mode fixed et la géométrie de l'espace
> réservé sont implémentés par ce terminal (modificateur `--fixed` de share styles + vue
> d'espace réservé `.lh-navbar__placeholder`) ; `placeholder` suit `fixed` par défaut
> (normalisation par `resolveNavbarProps` de share).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>Retour</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Bibliothèque de composants lh-ui</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>Réglages</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

`title` est le titre central ; dès que `left-text` / `left-icon` ou `right-text` /
`right-icon` est non vide, la zone d'action correspondante est rendue :

```xml
<lh-navbar title="Bibliothèque de composants lh-ui" left-text="Retour" left-icon="arrow-left" />
```

## Événements des actions gauche / droite

La zone d'action émet `left-click` / `right-click` via `catchtap` (detail vide) :

```xml
<lh-navbar
  title="Détails"
  left-text="Retour"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## Épinglage en haut et espace réservé

`fixed` épingle la barre en haut (z-index 1000, sous floating-panel et la pile des couches
volantes) ; `placeholder` suit `fixed` par défaut (espace réservé anti-affaissement) ;
`placeholder="{{false}}"` explicite supprime l'espace réservé (la mise en page est laissée à
votre charge) :

```xml
<lh-navbar title="Épinglée" fixed="{{true}}" />
<!-- Équivalent à -->
<lh-navbar title="Épinglée" fixed="{{true}}" placeholder="{{true}}" />
```

## Séparateur inférieur

`bordered` vaut `true` par défaut (séparateur inférieur) ; `bordered="{{false}}"` le désactive :

```xml
<lh-navbar title="Sans séparateur" bordered="{{false}}" />
```

## Slot de titre personnalisé

Lorsque `title` n'est pas transmis, le slot par défaut porte le contenu de la zone de titre :

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>Titre personnalisé</text>
  </view>
</lh-navbar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre central | string | `''` |
| left-text | Texte du bouton gauche (peut s'afficher avec left-icon) | string | `''` |
| left-icon | Nom de l'icône gauche (nom du glyphe iconfont) | string | `''` |
| right-text | Texte du bouton droit (peut s'afficher avec right-icon) | string | `''` |
| right-icon | Nom de l'icône droite (nom du glyphe iconfont) | string | `''` |
| bordered | Séparateur inférieur | boolean | `true` |
| fixed | Épinglée en haut | boolean | `false` |
| placeholder | Espace réservé lorsque fixed (identique à fixed par défaut) | boolean | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Zone de titre (active lorsque title n'est pas transmis) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| left-click | Clic sur l'action gauche (rendu conditionné par la porte showLeft) | — |
| right-click | Clic sur l'action droite (rendu conditionné par la porte showRight) | — |

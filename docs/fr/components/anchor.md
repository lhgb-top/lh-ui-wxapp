# Ancre

Permet de sauter à un emplacement précis de la page.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">Section 1</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">Section 2</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">Contenu de la section 1</view>
<view id="section-2">Contenu de la section 2</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Section 1' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Clic sur une ancre : si `target` est fourni, l'événement `update:scrollIntoView`
est émis afin que l'utilisateur le lie au `scroll-into-view` du scroll-view ; à
défaut, `wx.pageScrollTo({ selector })` sert de repli. Les nœuds d'ancre se
trouvent dans la page de l'utilisateur ; la mesure passe par le SelectorQuery au
niveau de la page.

## Imbrication

`items` accepte des `children` imbriqués (indentation automatique selon la
profondeur) :

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| items | Liste des ancres (`id` / `title` / `children`) | array | `[]` |
| target | Marqueur du scroll-view ancré (fourni → contrat événementiel) | string | — |
| scroll-top | Injection de la hauteur de défilement | number | `0` |
| offset | Décalage par rapport au haut | number | `0` |
| direction | Direction d'agencement | string | `vertical` |
| smooth | Défilement fluide (utilisé par le repli au niveau page) | boolean | `true` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement de l'ancre active | `{ id }` |
| click | Clic sur un lien d'ancre | `{ id }` |
| update:scrollIntoView | Contrat de positionnement du défilement (à lier à scroll-into-view) | `{ id }` |

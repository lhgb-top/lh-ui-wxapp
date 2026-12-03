# Lien

Lien textuel : la couleur sémantique et la forme du soulignement reposent sur les fonctions pures de share core
(source de vérité : `getLinkClassNames`). Sur ce terminal, `href` n'a aucune sémantique de navigation : les
clics sont systématiquement transmis à la couche métier via `bind:click`.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">Lien par défaut</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">Principal</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">Succès</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">Avertissement</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">Danger</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">Information</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">Soulignement permanent</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">Désactivé</span></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-link bind:click="onClick">Voir les détails</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'Clic sur le lien (traité par la couche métier)', icon: 'none' })
  },
})
```

## Types sémantiques

```xml
<lh-link type="primary" bind:click="onClick">Principal</lh-link>
<lh-link type="success" bind:click="onClick">Succès</lh-link>
<lh-link type="warning" bind:click="onClick">Avertissement</lh-link>
<lh-link type="danger" bind:click="onClick">Danger</lh-link>
<lh-link type="info" bind:click="onClick">Information</lh-link>
```

## Forme du soulignement

```xml
<lh-link type="primary" underline="always">Soulignement permanent</lh-link>
<lh-link type="primary" underline="none">Aucun soulignement</lh-link>
<lh-link type="primary" underline="hover">Par défaut (pas de survol sur ce terminal)</lh-link>
```

## Désactivation

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">Lien désactivé</lh-link>
```

L'état désactivé ne déclenche pas `bind:click`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type sémantique `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | Forme du soulignement `always` / `hover` / `none` | string | `hover` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:click | Clic (pas de déclenchement à l'état désactivé) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du lien |
| prefix | Emplacement de l'icône de préfixe |
| suffix | Emplacement de l'icône de suffixe |

## Dégradations sur l'app

- `href` / `target` ne sont pas pris en charge : une Mini Program n'offre pas la sémantique de
  navigation de la balise `a` ; les clics sont systématiquement transmis à la couche métier via
  l'événement `bind:click` (même approche que le terminal MP d'uniapp)
- La forme de soulignement hover n'a pas d'effet sur ce terminal (pas de sémantique de survol) :
  la forme hover par défaut est rendue sans soulignement ; les modificateurs `always` / `none`
  sont appliqués au nœud de texte `.lh-link__text` via un correctif à la compilation
  (les vues n'ont pas de capacité de rendu de la décoration de texte)
- Les attributs aria ne sont pas pris en charge (canal d'accessibilité des MP)

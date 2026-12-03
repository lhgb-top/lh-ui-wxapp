# Ancrage

Fixe un élément de la page dans la zone visible.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">Épinglé en haut</span>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base (défilement au niveau page)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>Épinglé en haut</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop` est injecté par l'utilisateur (défilement de la page via
`onPageScroll`, scroll-view via `detail.scrollTop` de `bindscroll`). La mesure
de remplacement passe par createSelectorQuery : en mode fixed, c'est l'emplacement
qui est mesuré, sinon l'élément lui-même (pour éviter une boucle de rétroaction).

## Épinglage en bas

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

Lorsque `offset-bottom > 0`, la détermination de l'épinglage en bas est activée
(prioritaire sur offset-top).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| offset-top | Décalage par rapport au haut | number | `0` |
| offset-bottom | Décalage par rapport au bas (>0 → épinglage en bas) | number | `0` |
| target | Marqueur de conteneur de défilement (sans effet sur l'app, alignement API uniquement) | string | — |
| scroll-top | Injection de la hauteur de défilement (pilote la détermination) | number | `0` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement d'état de l'épinglage | `{ fixed }` |

::: tip Dégradations sur l'app
Le chemin d'optimisation IntersectionObserver n'est pas pris en charge par MP ;
tout passe par une mesure pilotée par le défilement ; `target` (sélecteur de
conteneur de défilement H5) est sans effet sur l'app.
:::

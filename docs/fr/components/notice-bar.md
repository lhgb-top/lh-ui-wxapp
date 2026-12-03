# Barre d'avis

Diffusion en bandeau défilant : lorsque le contenu déborde du conteneur, il défile horizontalement (entrée par le bord droit, sortie par le bord gauche, en boucle continue) ; le mode statique et
l'empilement multiligne sont également pris en charge. Avec `closeable`, le bouton de fermeture
émet `close` puis le composant se masque ; la méthode `replay` permet de rejouer (elle émet
`replay` et relance le défilement après une nouvelle mesure).

> **Différences entre plateformes (consignées)** : sur ce terminal MP, le défilement est
> **piloté par setData** — le web utilise CSS animation / rAF, alors qu'ici chaque battement
> de 30 ms fait avancer de `speed` × 30 / 1000 px ; toute la géométrie (besoin de défilement
> ou non, durée d'un cycle, nombre de copies du texte en boucle) est calculée par les fonctions
> pures de share core/notice-bar. **Les textes multilignes (séparés par `\n`) sont empilés
> statiquement** ; le défilement n'est piloté que dans le cas d'une seule ligne (le défilement
> multiligne n'a aucun intérêt de lecture sur les écrans étroits, orientation consignée pour
> ce terminal).

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">Annonce système : la famille lh-ui accueille cinq nouveaux groupes de composants, à découvrir.</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (le défilement est un comportement à l'exécution)</p>

## Utilisation de base

`text` est le texte diffusé ; `mode` vaut `roll` par défaut (défilement lorsque le contenu déborde,
vitesse 60 px/s, délai de premier passage 1000 ms) :

```xml
<lh-notice-bar text="Annonce système : la famille lh-ui accueille cinq nouveaux groupes de composants, à découvrir." />
```

## Icône gauche et bouton de fermeture

`left-icon` est le nom de l'icône d'annonce (nom du glyphe iconfont) ; `closeable` affiche le
bouton de fermeture à droite ; après un clic émettant `close`, le composant se masque :

```xml
<lh-notice-bar
  text="Annonce fermable"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## Mode statique

Avec `mode="none"`, le contenu est immobile (en mode roll, l'affichage est également statique tant
que le contenu ne déborde pas) :

```xml
<lh-notice-bar text="Annonce statique" mode="none" />
```

## Vitesse et délai de premier passage

`speed` est la vitesse de défilement (px/s) et `delay` le délai du premier passage (ms) :

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## Rejeu

Récupérez l'instance du composant via `selectComponent` puis appelez la méthode `replay` (elle
émet l'événement `replay` et relance le défilement après une nouvelle mesure) :

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('Rejeu')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## Textes multilignes

Les textes séparés par `\n` sont empilés ligne par ligne statiquement (orientation consignée
pour ce terminal, pas de défilement) :

```xml
<lh-notice-bar text="{{'Première annonce\nDeuxième annonce'}}" mode="none" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| text | Texte diffusé (multiligne avec `\n` : rendu ligne par ligne) | string | `''` |
| mode | Mode de diffusion (`roll` défilement / `none` statique) | string | `'roll'` |
| speed | Vitesse de défilement px/s | number | `60` |
| delay | Délai du premier passage ms | number | `1000` |
| closeable | Bouton de fermeture à droite | boolean | `false` |
| left-icon | Nom de l'icône d'annonce gauche (nom du glyphe iconfont) | string | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| close | Clic sur le bouton de fermeture (masquage interne) | — |
| replay | Rejeu (déclenché par la méthode d'instance `replay`) | — |

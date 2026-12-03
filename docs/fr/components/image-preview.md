# Aperçu d’image

Aperçu d'images : visualisation en plein écran d'une liste d'images, avec zoom et défilement natifs. Le déclencheur est enveloppé par le slot par défaut, un clic l'ouvre ; un contrôle impératif est également possible via `selectComponent` avec `open(index)` / `close()`.

> **Différences entre plateformes (consignées)** : ce terminal **est dégradé en une fine enveloppe autour de l'API native `wx.previewImage`** — la forme auto-dessinée des trois terminaux web (portal + gestes + swiper auto-dessiné) n'est pas livrée sur ce terminal, l'aperçu natif apportant gratuitement zoom / défilement / pincement. Le composant lui-même **ne rend ni masque / ni swiper / ni couche de gestes** : la vue racine n'est que l'enveloppe du déclencheur (slot par défaut). La conversion des index (bouclage / écrêtage aux bornes), la décision d'ouverture, le texte d'index et les étiquettes d'accessibilité consomment tous les fonctions pures de share core/image-preview ; `swipe-duration` / `close-on-press-overlay` / `show-close` / `min-zoom` / `max-zoom` sont des **espaces réservés pour l'alignement de la surface API**, `wx.previewImage` n'offre pas ces capacités, **ils sont sans effet sur ce terminal**. `close()` n'a pas d'API native de fermeture : il met `model-value = -1` et déclenche l'événement `close`.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools / à wx.previewImage sur un appareil réel pour le rendu réel (l'illustration ci-dessus est uniquement schématique)</p>

## Utilisation de base

`images` est la liste des adresses des images, `model-value` est l'index courant (`-1` = fermé, contrôlé). Le slot par défaut enveloppe le déclencheur : un clic ouvre à partir de l'index courant :

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## Appel de méthode

Appelez `open(index)` / `close()` via `selectComponent` :

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">Ouvrir la 2e image</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index 0 par défaut
}
```

L'index de `open(index)` est normalisé par `resolveImagePreviewIndex` de share : avec `loop=true` (par défaut), un index hors bornes ou négatif est replié modulo le nombre total, sinon il est écrêté au premier / au dernier élément.

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Déclenché après l'ouverture réussie de `open()` (l'aperçu natif ne rappelle pas lors du changement, la réécriture contrôlée est à la charge du consommateur) | `{ index: number }` |
| close | Déclenché par `close()` (`wx.previewImage` n'a pas de rappel de fermeture natif) | `{}` |
| update:model-value | Déclenché lorsque `open()` / `close()` réécrivent modelValue (aligné sur les conventions de dialog / drawer) | `{ value: number }` |

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| images | Liste des adresses des images (sur un tableau vide, le garde-fou de `open()` empêche l'ouverture) | `string[]` | `[]` |
| model-value | Index courant (contrôlé ; `-1` = fermé) | `number \| null` | `-1` |
| loop | Défilement en boucle (agit sur la normalisation de l'index de `open(index)`) | `boolean` | `true` |
| show-index | Affiche l'indicateur d'index (ce terminal ne rend pas d'indicateur auto-dessiné, ne produit que le champ de vue `indexText`) | `boolean` | `true` |
| swipe-duration | Durée de l'animation de défilement en ms (**espace réservé pour l'alignement de l'API, sans effet**) | `number \| null` | `300` |
| close-on-press-overlay | Fermer au clic sur le masque (**espace réservé pour l'alignement de l'API, sans effet**) | `boolean` | `true` |
| show-close | Afficher le bouton de fermeture (**espace réservé pour l'alignement de l'API, sans effet**) | `boolean` | `true` |
| min-zoom | Limite basse du zoom à deux doigts (**espace réservé pour l'alignement de l'API, l'aperçu natif gère lui-même le zoom, sans effet**) | `number \| null` | `1` |
| max-zoom | Limite haute du zoom à deux doigts (**espace réservé pour l'alignement de l'API, l'aperçu natif gère lui-même le zoom, sans effet**) | `number \| null` | `3` |

## Méthodes

| Méthode | Description | Paramètre |
| --- | --- | --- |
| open | Ouvre l'aperçu natif (index 0 par défaut, normalisé par loop ; sur une liste vide, un garde-fou avertit et n'ouvre pas) | `(index?: number)` |
| close | Ferme (pas d'API native de fermeture : met modelValue = -1 et déclenche l'événement close) | — |

## Accessibilité

La vue racine porte `aria-role="button"` + `aria-label` (repli « Aperçu d'image i / N » lorsqu'aucune étiquette personnalisée n'est transmise) ; l'état d'ouverture est produit par `getImagePreviewClassNames` de share via le modificateur `lh-image-preview--visible` (le template de ce terminal ne rend pas le masque, la classe n'est qu'un champ de vue d'état d'ouverture permettant au consommateur de l'identifier).

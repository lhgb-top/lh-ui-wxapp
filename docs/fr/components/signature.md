# Signature

Canevas de signature : les traits tactiles sont lissés en temps réel par des courbes
de Bézier quadratiques (tracé incrémental) ; la signature prend en charge l'annulation,
l'effacement, la gomme et l'export d'une image temporaire, au service des cas d'usage
tels que la signature manuscrite en formulaire ou l'accusé de réception.
Forme canvas 2d, les traits sont pilotés par les fonctions pures de share core/signature.

> **Différences entre plateformes (inscrites)** : la présente plateforme adopte la
> **forme canvas 2d** — le mini-programme ne dispose que d'événements tactiles (pas de
> pointer) ; `touches[0].clientX/Y` sont des coordonnées de la fenêtre, la couche du
> composant soustrait d'abord le décalage de disposition du canevas pour revenir au
> système de coordonnées du canevas (le ctx est déjà mis à l'échelle selon le dpr ; la
> conversion en pixels physiques est portée par ctx.scale, même convention que
> lh-chart / lh-qrcode) ; le wxml ne pouvant pas appeler de fonctions, la hauteur du
> canevas / l'état vide / le label d'accessibilité sont précalculés par la couche logique
> `createLhSignatureViewState` puis transmis directement au modèle. **Format d'export** :
> canvas 2d n'a pas de `toDataURL` synchrone ; sur l'app, `toDataURL(type?, quality?)`
> passe par `wx.canvasToTempFilePath` pour un export asynchrone dont le résultat est
> renvoyé via l'événement `export` sous la forme `{ url, tempFilePath }` (en cas
> d'échec, une alerte est émise sans lever d'erreur).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        Veuillez signer
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">Largeur de ligne 3 · hauteur 200 · ligne de repère</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus est uniquement schématique)</p>

## Utilisation de base

Par défaut, largeur de ligne 3 et hauteur de canevas 200 (la largeur, 100 %, est
déterminée par le conteneur parent). Les méthodes du composant sont appelées via
`selectComponent` : `undo()` pour annuler, `clear()` pour effacer, `isEmpty()` pour
le test de vacuité, `toDataURL(type?, quality?)` pour l'export :

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // Annuler le dernier trait
sig.clear()                     // Effacer le canevas
sig.isEmpty()                   // Le canevas est-il vide
sig.toDataURL('image/png', 1)   // Export asynchrone → url reçue via bind:export
```

## Ligne de repère

`guideline` active une ligne pointillée de référence (située aux deux tiers de la
hauteur du canevas, dans la partie inférieure, conformément aux habitudes de signature
chinoises) :

```xml
<lh-signature guideline />
```

## Couleur du trait / largeur de ligne / couleur de fond personnalisées

Le canevas ne peut pas consommer les jetons `var(--lh-*)` ; en l'absence de valeur
transmise, le repli utilise une palette de couleurs littérale identique aux jetons de
share styles (trait `#1D2129`, fond `#FFFFFF`) :

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## Hauteur

`height` est la hauteur du canevas en px (200 par défaut ; les valeurs illégales sont
replacées sur 200) :

```xml
<lh-signature height="{{ 120 }}" />
```

## Gomme

`eraser` active le mode d'effacement : les traits suivants effacent les traits
existants sous le chemin grâce à la composition `destination-out` (undo / redessin
rejouent selon le mode de composition) :

```xml
<lh-signature eraser />
```

## Désactivation

`disabled` désactive le dessin (le modificateur `--disabled` est appliqué, les touches
ne sont pas prises en compte) :

```xml
<lh-signature disabled />
```

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| `start` | Pose du trait (touchstart) | `{ point: { x, y } }` (coordonnées canevas) |
| `signing` | Tracé en cours (touchmove) | `{ point: { x, y } }` |
| `end` | Levée du trait (touchend) | `{ point: { x, y } }` (dernier point) |
| `export` | Export `toDataURL` terminé | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## Méthodes

| Méthode | Description | Retour |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | Export d'une image temporaire (asynchrone, le résultat est renvoyé via l'événement `export` ; type prend en charge `image/png` / `image/jpeg`) | `void` |
| `clear()` | Effacer le canevas | `void` |
| `undo()` | Annuler le dernier trait (no-op si l'instantané est vide) | `void` |
| `isEmpty()` | Le canevas est-il vide | `boolean` |

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| pen-color | Couleur du trait (en l'absence de valeur, repli sur le foncé `#1D2129`) | `string` | `''` |
| line-width | Largeur de ligne (les valeurs illégales sont replacées sur 3) | `number \| null` | `3` |
| background-color | Couleur de fond (en l'absence de valeur, repli sur le clair `#FFFFFF`) | `string` | `''` |
| disabled | Désactiver le dessin | `boolean` | `false` |
| guideline | Ligne de repère | `boolean` | `false` |
| height | Hauteur du canevas en px (les valeurs illégales sont replacées sur 200) | `number \| null` | `200` |
| eraser | Mode gomme | `boolean` | `false` |

## Accessibilité

Le nœud racine porte `aria-role="img"` + `aria-label="Signature"` ; l'espace réservé
d'état vide `lh-signature__placeholder` affiche « Veuillez signer » en l'absence de
trait. Le composant est à état interne, sans prop contrôlée : le trait est entièrement
piloté par le toucher.

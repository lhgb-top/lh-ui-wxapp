# Filigrane

Filigrane : couche de pavage superposée au contenu protégé (`pointer-events:none` +
anti-sélection). Deux modes : texte et image.

> **Différences entre plateformes (consignées)** : ce terminal adopte la forme
> **pavage en grille CSS** (même convention qu'uniapp, pas de tuile canvas) — cellules de
> grille en vue + pavage par transform rotate, la conversion des positions de pavage
> passe par la fonction pure `layoutWatermarkCells` de share core, les dimensions du
> conteneur sont mesurées via createSelectorQuery dans la portée du composant ; les trois
> terminaux web utilisent un pavage par image dataURL canvas.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">Contenu protégé</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">famille lh-ui</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">famille lh-ui</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-watermark content="famille lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Contenu protégé : le filigrane se superpose à cette zone sans bloquer les interactions.</text>
  </view>
</lh-watermark>
```

## Filigrane d'image et plein écran

`image` prime sur `content` ; `fullscreen` couvre la fenêtre (positionnement fixed) :

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Texte du filigrane (plusieurs lignes séparées par `\n`) ; en vigueur en l'absence d'image | `string` | `''` |
| image | Adresse de l'image du filigrane ; prime sur content si transmis | `string` | `''` |
| opacity | Opacité globale (0-1) | `number` | `0.15` |
| rotate | Angle de rotation de la cellule | `number` | `-22` |
| gap-x | Espacement horizontal en px | `number` | `100` |
| gap-y | Espacement vertical en px (reprend gap-x en l'absence de valeur) | `number` | — |
| font-size | Taille de police du texte en px (reprend le jeton watermark.fontSize en l'absence de valeur) | `number` | — |
| font-color | Couleur du texte (reprend le jeton color.text.primary en l'absence de valeur) | `string` | — |
| z-index | Niveau z de la couche de filigrane (reprend zIndex.normal en l'absence de valeur) | `number` | — |
| fullscreen | true couvre tout l'écran ; false en positionnement absolu par rapport au plus proche ancêtre positionné | `boolean` | `false` |
| disabled | Désactive le filigrane (la couche n'est pas rendue) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu protégé (le filigrane se superpose par-dessus) |

## Accessibilité

La couche de filigrane porte `aria-hidden="true"` ; le noeud racine porte
`aria-role="region"` + `aria-label`.

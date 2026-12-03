# Panneau flottant

Panneau flottant en partie inférieure : la hauteur s'aimante aux crans d'ancrage, la poignée d'en-tête (ou l'ensemble de la zone de contenu) suit le doigt pendant le glissement, et le relâchement s'aimante au cran le plus proche. Couvre les scénarios de panneau de filtrage, d'informations complémentaires, d'actions en bas, etc.

> **Différences entre plateformes (consignées)** : le `position: fixed` du nœud racine est fourni par share styles `.lh-floating-panel` (bottom: 0, left/right: 0), la hauteur est portée par le style en ligne (en px du cran d'aimantation) ; pendant le glissement, on ajoute `--dragging` pour désactiver la transition de hauteur afin de suivre le doigt (la transition de share styles est pilotée par la bascule d'état de glissage gérée par JS). La Mini Program ne dispose que d'événements tactiles (pas de pointer), `touches[0].clientY` est converti en hauteur de panneau via `computeDragHeight` de share ; le wxml ne pouvant appeler de fonctions, la hauteur des crans / les noms de classe / les étiquettes d'accessibilité sont précalculés par `createLhFloatingPanelViewState` de la couche logic puis transmis directement au template. La hauteur de la zone d'affichage est obtenue via `wx.getWindowInfo().windowHeight` (repli sur `getSystemInfoSync`), le mode contrôlé prime : tout changement de `model-value` recalcule la hauteur du panneau.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">Contenu de la page</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>Cran 0 · hauteur 60px (ancres par défaut [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">Glisser vers le haut pour surélever · vers le bas pour rabaisser · le relâchement s'aimante au cran le plus proche</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus est uniquement schématique)</p>

## Utilisation de base

Les ancrages par défaut sont `[60, '40%']` (40 % convertis en px à partir de la hauteur de la zone d'affichage) ; `model-value` contrôle le cran d'aimantation courant (contrôlé, 0 par défaut). Glissez la poignée d'en-tête : elle suit le doigt, et le relâchement s'aimante au cran le plus proche en émettant `change` / `heightChange` :

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>Contenu</view>
</lh-floating-panel>
```

## Ancres personnalisées

`anchors` est un tableau de valeurs en px ou de chaînes `'pourcentage'` (converties à partir de la hauteur de la zone d'affichage), dédupliquées et triées par ordre croissant ; un tableau vide retombe sur la valeur par défaut `[60, '40%']` :

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` reçoit le contenu du panneau ; `header` remplace la poignée par défaut (si non transmis, `lh-floating-panel__handle` est rendu) :

```xml
<lh-floating-panel>
  <view slot="header">Faites glisser ici</view>
  <view>Contenu</view>
</lh-floating-panel>
```

## Glissement par l'en-tête uniquement

Avec `content-draggable=false`, la zone de contenu est un simple conteneur de défilement et le glissement est limité à la poignée d'en-tête :

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## Zone de sécurité et désactivation

`safe-area-inset-bottom` (true par défaut) ajoute la marge inférieure `--safe-area` ; `disabled` désactive le glissement (le panneau reste fixé au cran actuel) :

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| Événement | Description | detail |
| --- | --- | --- |
| `update:model-value` | Réécrit le cran contrôlé après aimantation au relâchement | `{ value: index }` |
| `change` | Changement du cran d'aimantation (produit au relâchement) | `{ index }` |
| `heightChange` | Changement de la hauteur du panneau (produit au relâchement) | `{ height }` |

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| anchors | Tableau des hauteurs d'aimantation (px ou 'pourcentage' ; un tableau vide retombe sur la valeur par défaut `[60, '40%']`) | `Array<number \| string>` | `[]` |
| model-value | Indice du cran d'aimantation courant (contrôlé, écrêté aux bornes) | `number \| null` | `0` |
| content-draggable | La zone de contenu peut être glissée (false : en-tête uniquement) | `boolean` | `true` |
| safe-area-inset-bottom | Marge de la zone de sécurité inférieure | `boolean` | `true` |
| disabled | Désactivé | `boolean` | `false` |

## Accessibilité

Le nœud racine porte `aria-role="region"` + `aria-label` (repli « Panneau flottant, cran i / N »).

# Grille

Grille CSS à 24 colonnes : conteneur `lh-row` + colonnes `lh-col`.

> Différence sur l'app : les points de rupture responsifs (xs à xl) ne sont pas exposés — les Mini Programs n'ont pas de matchMedia (côté uniapp, le mode MP est également dégradé à xs) ; `gutter` (l'espacement entre colonnes) est reporté (côté uniapp il est transmis via provide/inject, mécanisme absent ici).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Décalage et alignement des colonnes

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| justify | Disposition sur l'axe principal (start / center / end / space-between / space-around) | string | `start` |
| align | Alignement sur l'axe transversal (top / middle / bottom) | string | `top` |
| wrap | Renvoi à la ligne | boolean | `true` |

## Col Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| span | Nombre de colonnes occupées (système à 24 colonnes, 0 = n'occupe aucune colonne, sert uniquement au positionnement) | number | `24` |
| offset | Nombre de colonnes de décalage à gauche | number | `0` |
| push | Nombre de colonnes de décalage vers la droite | number | `0` |
| pull | Nombre de colonnes de décalage vers la gauche | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | row : contenu de la grille, col : contenu de la colonne (les deux composants n'ont qu'un slot par défaut) |

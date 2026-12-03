# Espacement

Maintient un espacement cohérent entre les composants ; les niveaux prédéfinis sont
mappés sur les jetons d'espacement (spacing), et les valeurs en pixels sont également
prises en charge.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">A</button>
    <button class="lh-button lh-button--default lh-button--small">B</button>
    <button class="lh-button lh-button--default lh-button--small">C</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Vertical large</button>
    <button class="lh-button lh-button--default lh-button--small">Vertical large</button>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-space size="small">
  <lh-button size="small">Bouton 1</lh-button>
  <lh-button size="small">Bouton 2</lh-button>
</lh-space>
```

## Vertical et espacement personnalisé

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Premier élément</lh-button>
  <lh-button>Deuxième élément</lh-button>
</lh-space>

<!-- Nombre en pixels / tableau [horizontal, vertical] (littéral WXML direct, sans passer par data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Direction de la disposition (horizontal / vertical) | string | `horizontal` |
| size | Espacement : `small` / `medium` / `large` / nombre en pixels / [horizontal, vertical] | string / number / number[] | `medium` |
| wrap | Renvoi à la ligne (direction horizontale uniquement) | boolean | `true` |
| alignment | Alignement (start / center / end / baseline) | string | `start` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu espacé (l'espacement est appliqué à chaque nœud enfant) |

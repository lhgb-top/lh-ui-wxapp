# Spinner (indicateur de chargement)

Indicateur de chargement rotatif léger : anneau en view + border (le mini-programme
n'a pas de SVG).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-spinner></lh-spinner>
```

## Taille

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## Couleur

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

En l'absence de `color`, la couleur du texte est suivie (héritage de `currentColor`),
l'indicateur peut être mélangé avec du texte.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| size | Taille (`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | Couleur (une chaîne vide suit la couleur du texte) | string | — |

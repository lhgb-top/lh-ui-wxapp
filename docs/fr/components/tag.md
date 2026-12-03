# Étiquette

Étiquettes servant à marquer et à sélectionner.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Étiquette</span>
    <span class="lh-tag lh-tag--success">Succès</span>
    <span class="lh-tag lh-tag--warning">Avertissement</span>
    <span class="lh-tag lh-tag--danger">Danger</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Arrondi</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">Contour</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tag type="primary">Étiquette</lh-tag>
<lh-tag type="success">Succès</lh-tag>
<lh-tag type="warning">Avertissement</lh-tag>
<lh-tag type="danger">Danger</lh-tag>
```

## Fermable

```xml
<lh-tag closable type="primary" bind:close="onClose">Fermable</lh-tag>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type | string | `default` |
| size | Taille | string | Configuration globale ou `medium` |
| closable | Fermable | boolean | `false` |
| disabled | Désactivé (ne déclenche pas close) | boolean | `false` |
| round | Coins arrondis | boolean | `false` |
| hit | Forme en contour | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de l'étiquette (texte) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:close | Clic sur le bouton de fermeture | — |

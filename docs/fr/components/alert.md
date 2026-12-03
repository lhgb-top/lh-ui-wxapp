# Alerte

Affichage statique d'un avertissement : icône sémantique, titre, description et
action de fermeture facultative.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Information</div>
        <div class="lh-alert__description">Ceci est une alerte de type info.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Succès</div>
        <div class="lh-alert__description">L'opération s'est terminée avec succès.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-alert type="info" title="Information" description="Ceci est une alerte de type info."></lh-alert>
<lh-alert type="success" title="Succès"></lh-alert>
<lh-alert type="warning" title="Avertissement"></lh-alert>
<lh-alert type="danger" title="Erreur"></lh-alert>
```

## Icône et style épuré

```xml
<lh-alert type="info" show-icon title="Avec icône"></lh-alert>
<lh-alert type="success" show-icon plain title="Épuré + icône"></lh-alert>
```

## Fermable

```xml
<lh-alert type="warning" closable title="Alerte fermable" bind:close="onAlertClose"></lh-alert>
```

Après un clic sur le nœud de fermeture, le composant se masque lui-même et
déclenche l'événement `close`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type sémantique (`info` / `success` / `warning` / `danger`) | string | `info` |
| title | Titre (lorsqu'il est présent, ajoute `--with-title`) | string | — |
| closable | Fermable (affiche le nœud de fermeture) | boolean | `false` |
| show-icon | Afficher l'icône sémantique | boolean | `false` |
| plain | Style épuré | boolean | `false` |
| close-label | Texte d'accessibilité du nœud de fermeture | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la description |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| close | Déclenché au clic sur le nœud de fermeture (le composant se masque simultanément) | — |

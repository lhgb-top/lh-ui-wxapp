# Tooltip (infobulle)

Affiche une infobulle textuelle suite au clic / à l'appui long sur l'élément cible.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">Ceci est un texte d'infobulle</span>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tooltip content="Ceci est un texte d'infobulle" placement="top">
  <lh-button size="small">Infobulle au-dessus</lh-button>
</lh-tooltip>
```

Le clic et l'appui long partagent le même gardien d'affichage / masquage ; la racine du
déclencheur est figée en inline-block et se réduit à la largeur de son contenu.

## Largeur maximale

```xml
<lh-tooltip content="En cas de texte long, la largeur est comprimée via max-width avec passage à la ligne." max-width="160"></lh-tooltip>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Texte | string | — |
| placement | Côté d'apparition (12 côtés de share) | string | `top` |
| trigger | Mode de déclenchement (sur ce terminal : click / appui long ; hover dégradé en clic) | string | `click` |
| max-width | Largeur maximale | string / number | — |
| disabled | Désactivé | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| visible-change | Changement d'affichage (événement unique, sans scission show/hide) | `{ visible }` |

::: tip Notes de plateforme
`effect` est figé sur dark (comme sur le terminal uniapp) ; le délai d'affichage /
masquage ne s'applique qu'au hover/focus du H5, le clic répond immédiatement.
:::

# Onglets

Sépare des zones de contenu liées entre elles mais relevant de catégories différentes.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>Utilisateurs</text></div>
      <div class="lh-tabs__tab"><text>Rôles</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">Contenu de la gestion des utilisateurs</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="Utilisateurs">Contenu de la gestion des utilisateurs</lh-tab-pane>
  <lh-tab-pane name="b" label="Rôles">Contenu de la configuration des rôles</lh-tab-pane>
  <lh-tab-pane name="c" label="Permissions" disabled>Contenu des permissions</lh-tab-pane>
</lh-tabs>
```

L'en-tête des onglets est porté par un `scroll-view` (scroll-x) pour éviter le
débordement ; les panneaux sont toujours rendus et basculent via `hidden`. Les
enregistrements d'onglets sont recensés via les relations par `lh-tab-pane` (un changement
de label notifie le conteneur pour un nouveau recensement).

## Forme carte et fermable

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

Après le déclenchement de `tab-remove`, c'est à l'utilisateur de retirer le noeud
`lh-tab-pane` correspondant.

## Tabs.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Nom de l'onglet actif (contrôlé, renvoyé par `bind:update:model-value`) | string | — |
| type | Style (`line` / `card`) | string | `line` |
| closable | Onglets fermables | boolean | `false` |
| addable | Ajout possible | boolean | `false` |
| tab-position | Position de l'en-tête (`top` / `bottom`) | string | `top` |

## Tab-pane.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| name | Nom de l'onglet (identifiant unique) | string | — |
| label | Libellé de l'en-tête de l'onglet | string | — |
| disabled | Désactivé (en-tête non cliquable) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Changement de l'onglet actif | `{ value }` |
| tab-change | Changement de l'onglet actif | `{ name }` |
| tab-remove | Clic sur le bouton de fermeture | `{ name }` |
| tab-add | Clic sur le bouton d'ajout | — |

::: tip Notes de plateforme
La navigation au clavier (roving tabindex) n'est pas implémentée ; les `lazy` /
`before-leave` / `editable` / `border-card` de plus ne sont pas fournis (cohérent avec la
décision de portage d'uniapp).
:::

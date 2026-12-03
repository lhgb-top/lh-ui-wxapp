# Popconfirm (confirmation contextuelle)

Au clic sur un élément, une bulle de confirmation s'ouvre, destinée aux opérations de
confirmation immédiate à risque modéré.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">Voulez-vous vraiment supprimer cet enregistrement ?</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-popconfirm
  title="Voulez-vous vraiment supprimer cet enregistrement ?"
  confirm-text="Supprimer"
  cancel-text="Réfléchir encore"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">Supprimer</lh-button>
</lh-popconfirm>
```

La couche volante passe par root-portal + une mesure asynchrone sur deux images (retournement
d'orientation par computePosition de share) ; un masque transparent intra-page gère la fermeture
lors d'un clic à l'extérieur (**la fermeture par le masque n'émet pas cancel**).

## Types sémantiques

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Contenu de la confirmation | string | — |
| type | Type sémantique (`info` / `warning` / `danger`) | string | `warning` |
| placement | Côté d'ouverture (12 côtés de share) | string | `top` |
| trigger | Mode de déclenchement (hover / focus dégradés en clic sur ce terminal) | string | `click` |
| visible | Affiché ou non (contrôlé) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| show-icon | Afficher l'icône sémantique | boolean | `true` |
| confirm-text | Texte du bouton de confirmation | string | `确定` |
| cancel-text | Texte du bouton d'annulation | string | `取消` |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:visible | Affichage / masquage | `{ value }` |
| confirm | Clic sur confirmer | — |
| cancel | Clic sur annuler (la fermeture par le masque n'émet pas cancel) | — |
| show / hide | Affichage / masquage | — |

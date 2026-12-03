# Vide

Espace réservé d'état vide : illustration à icône + description + zone d'actions.

> Différence sur l'app : l'illustration par défaut à l'encre de Chine est en svg, or les Mini Programs ne supportent pas `<svg>` — dégradée en illustration iconfont ; une illustration personnalisée passe par la prop `image`. L'illustration par slot par défaut des terminaux vue3 / uniapp n'est pas supportée car une Mini Program ne peut pas détecter le contenu d'un slot.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">Il n'y a rien par ici</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-empty description="Il n'y a rien par ici"></lh-empty>
```

## Image personnalisée et zone d'actions

```xml
<lh-empty image="https://…/empty.png" description="Aucun résultat trouvé">
  <lh-button slot="actions" size="small" type="primary">Retour à l'accueil</lh-button>
</lh-empty>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| description | Texte de description de l'état vide | string | — |
| image | URL d'image personnalisée (remplace l'illustration par défaut) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| actions | Zone d'actions en bas (groupe de boutons) |

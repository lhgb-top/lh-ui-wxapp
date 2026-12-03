# Squelette

Affiche des espaces réservés (lignes de texte / avatar / blocs personnalisés) avant
que les données ne soient prêtes, puis laisse la place au contenu réel une fois prêtes.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

Lorsque `loading` vaut `false`, l'emplacement par défaut est restitué (contenu réel) :

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>Contenu réel</view>
</lh-skeleton>
```

## Espace réservé d'avatar et animation

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## Bloc réservé indépendant

`lh-skeleton-item` peut être assemblé hors conteneur selon les besoins (largeur /
hauteur en ligne) :

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| loading | Afficher ou non le squelette (false restitue l'emplacement par défaut) | boolean | `true` |
| rows | Nombre de lignes de texte (la dernière ligne est automatiquement raccourcie à 60 %) | number | `3` |
| avatar | Afficher l'espace réservé d'avatar | boolean | `false` |
| animated | Activer l'animation shimmer | boolean | `true` |

## Skeleton-item.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| variant | Forme du bloc réservé (`text` / `rect` / `circle`) | string | `text` |
| animated | Activer l'animation shimmer | boolean | `true` |

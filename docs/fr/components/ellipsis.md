# Ellipse

Troncation de texte : `line-clamp` CSS en priorité pour plusieurs lignes (le nombre de lignes est piloté par la variable CSS `--lh-ellipsis-rows`), `position="middle"` passe par la troncature JS (`truncateMiddle`, identique sur tous les terminaux). Couvre les scénarios de déplier/replier, de troncature médiane et d'action personnalisée (la troncature simple sur une seule ligne reste gérée par l'ellipsis du composant Text).

> **Différences entre plateformes (consignées)** : aucune spécificité sur ce terminal — la position end utilise le `-webkit-line-clamp` supporté par WXSS, la position middle passe par la troncature JS `truncateMiddle` de share core ; la troncature et les calculs d'état réutilisent toutes les fonctions pures de share core.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui est une famille de bibliothèques de composants multi-terminaux, à l'architecture à deux lignées</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui est une famille de bibliothèques de composants multi-terminaux, à l'architecture à deux lignées</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui est… dix sites de documentation en ligne</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui est une famille de bibliothèques de composants…<span style="color:#2b4c7c;font-size:12px;">Déplier</span></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Déploiement contrôlé

Transmettre la propriété `expanded` rend le composant contrôlé ; l'événement `change` se déclenche à chaque clic sur l'action, le consommateur peut s'en servir pour réécrire `expanded` :

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte | `string` | `''` |
| rows | Nombre de lignes visibles lorsqu'il est replié (>= 1 ; les valeurs invalides sont normalisées à 1) | `number` | `1` |
| expandable | Afficher l'action déplier / replier | `boolean` | `false` |
| expanded | État déployé (contrôlé ; géré en interne si non transmis) | `boolean` | — |
| action-text | Texte de l'action (si non transmis, recourt aux locales i18n ellipsis.expand / collapse) | `string` | `''` |
| position | Position de la troncature : end passe par le line-clamp CSS ; middle passe par la troncature JS sur une seule ligne | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Étiquette d'accessibilité (si non transmise, résume les 40 premiers caractères du contenu) | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | État déployé modifié (à chaque clic sur l'action) | `{ expanded: boolean }` |
| clickaction | Clic sur l'action (déclenché en même temps que change) | `{}` |

## Accessibilité

L'action est un nœud `text` indépendant (`aria-role="button"`), `aria-expanded` se synchronise avec l'état déployé ; le nœud racine porte `aria-role="text"` + `aria-label` qui, par défaut, résume les 40 premiers caractères du contenu.

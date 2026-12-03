# Liste

Chargement automatique en bas de liste (flux paginé) : porté par `scroll-view` (`scroll-y` +
`lower-threshold` + `bindscrolltolower`) ; la machine à états et le seuil de bas de liste consomment
`@lh-ui/share/lib/core/list/logic` ; l'indicateur de chargement intègre `lh-spinner`, et les textes
finished / error proviennent du pack de langues de share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Paysage, première entrée</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Fleurs et oiseaux, deuxième entrée</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Figures, troisième entrée</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">Plus aucun élément</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences entre plateformes (consignées)** : le support du défilement est le `scroll-view`
> auto-rendu par le composant (la prop `height` fixe la hauteur du conteneur) ; les scénarios de
> défilement au niveau page sont pilotés par `onReachBottom` de la page utilisatrice (le composant
> fonctionne en mode contrôlé). `empty-text` / le slot empty n'a pas d'effet sur ce terminal car
> le compte des enfants est indisponible (l'exécution d'une Mini Program ne peut pas récupérer
> la liste des nœuds enfants du slot par défaut) ; pour un état vide, utilisez `finished` +
> un `lh-empty` auto-rendu.

## Utilisation de base

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Paysage, première entrée', 'Fleurs et oiseaux, deuxième entrée'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Données reçues : ajout des entrées puis loading=false ; en fin de flux, finished=true ; en cas d'échec, error=true
      this.setData({ items: this.data.items.concat(['Figures, troisième entrée']), loading: false })
    }, 800)
  },
})
```

## Échec et nouvelle tentative

Dans l'état `error`, le bas de la liste affiche « Échec du chargement, touchez pour réessayer » ;
après un clic, le composant réécrit `update:error` et déclenche à nouveau `load`
(la couche utilisatrice récupère les données).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| loading | Chargement en cours (le slot loading est rendu en bas ; pendant ce temps, le déclenchement en bas de liste n'est pas répété) | `boolean` | `false` |
| finished | Tout est chargé (le bas affiche « Plus aucun élément » et la surveillance du bas de liste est arrêtée) | `boolean` | `false` |
| error | Échec du chargement (le bas affiche une entrée de réessai ; un clic redéclenche load) | `boolean` | `false` |
| offset | Avance du seuil de bas de liste en px (mappé sur le lower-threshold du scroll-view) | `number` | `100` |
| immediate-check | Vérification immédiate après le montage (load déclenché directement si le premier écran atteint le bas) | `boolean` | `true` |
| height | Hauteur du conteneur de défilement en px (0 = non défini, laissé à la contrainte du conteneur de la couche utilisatrice) | `number` | `0` |
| empty-text | Texte de l'état vide (sans effet sur ce terminal, conservé uniquement pour l'alignement du contrat) | `string` | — |
| aria-label | Nom accessible | `string` | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| load | Bas de liste atteint (ou vérification immédiate au montage réussie) : mettre à jour loading/finished/error après la récupération des données | — |
| update:error | Réécrit lors du clic sur le réessai en état error (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default (par défaut) | Contenu des entrées de la liste |
| loading | Indicateur de chargement (`lh-spinner` par défaut) |
| finished | Indicateur de fin de liste (« Plus aucun élément » par défaut, via le pack de langues) |
| error | Indicateur d'échec (« Échec du chargement, touchez pour réessayer » par défaut ; un clic redéclenche load) |

## Accessibilité

Le nœud racine porte `aria-role="feed"` ; lorsque `aria-label` n'est pas transmis, `getListAria`
de share core génère une annonce de repli selon l'état (chargement / fin de liste / échec et réessai).

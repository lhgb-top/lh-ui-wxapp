# Liste virtuelle

Liste virtuelle à hauteur fixe : un `scroll-view` porte la fenêtre de défilement + un
fantôme étire la hauteur totale + la fenêtre est translatée (share `computeRange` comme
source de vérité). `item-size` déclare la hauteur fixe (le mode hauteur dynamique n'est
pas implémenté sur ce terminal, voir les dégradations).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Élément 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Élément 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Élément 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Élément 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'Élément ' + (i + 1),
    })),
  },
})
```

Le texte d'un élément provient du champ `text` de l'élément de data (repli sur
`String(item)`).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Source de données (le texte de l'élément provient du champ text, repli sur String(item)) | array | `[]` |
| height | Hauteur du conteneur (un nombre est en px) | number \| string | `300` |
| item-size | Hauteur d'élément en mode hauteur fixe | number | `40` |
| overscan | Nombre d'éléments de surbalayage | number | `2` |

## Dégradations sur l'app

- `itemSize` en hauteur dynamique n'est pas implémenté : les fonctions ne peuvent pas
  traverser les properties, ce terminal ne prend en charge que la hauteur fixe
  déclarative `item-size` (pas de ResizeObserver sur MP, même convention que la branche
  MP d'uniapp)
- Le slot default pour un modèle d'élément personnalisé n'est pas implémenté : les Mini
  Programs n'ont pas de slots à portée, l'élément ne peut pas accéder aux données
  index / item, le texte de l'élément passe par le champ text

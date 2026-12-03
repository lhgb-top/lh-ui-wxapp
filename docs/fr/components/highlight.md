# Surlignage

Surlignage de mots-clés dans un texte : `content` est découpé selon `keywords` (tableau ou chaîne unique) en segments correspondants / segments ordinaires ; les segments correspondants sont marqués par `lh-highlight__mark` (couleurs des jetons de la famille + semibold), les segments ordinaires sont rendus en texte simple. Couvre les scénarios tels que le surlignage des résultats de recherche et la mise en évidence d'informations clés.

> **Différences entre plateformes (consignées)** : aucune spécificité sur ce terminal — le découpage / le comptage des correspondances / la troncature / la normalisation de la casse réutilisent toutes les fonctions pures de share core (`splitByKeywords`, etc.) ; le wxml ne pouvant appeler de fonctions, la séquence des segments (`segments`) est précalculée par `createLhHighlightViewState` de la couche logic puis transmise directement au template pour le rendu. La correspondance de plusieurs mots-clés se fait par longueur décroissante (le plus long d'abord, afin qu'un mot court ne vienne pas couper un mot long).

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui est une </span><span class="lh-highlight__mark">bibliothèque de composants</span><span> multi-terminaux, à l'architecture à deux lignées</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>En l'absence de mot-clé correspondant, le texte reste simple (--plain)</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>Surlignage des </span><span class="lh-highlight__mark">mots-clés</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', 'bibliothèque de composants']}}" />
<!-- La forme chaîne unique est équivalente -->
<lh-highlight content="{{longText}}" keywords="bibliothèque de composants" />
```

## Sensibilité à la casse

Par défaut, la casse n'est pas prise en compte (la comparaison se fait après normalisation en minuscules, le segment correspondant conserve la casse d'origine) ; avec `case-sensitive`, la correspondance est stricte :

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Style de correspondance personnalisé

`highlight-class` est ajouté après `lh-highlight__mark` sur le segment correspondant, `highlight-style` sert de style en ligne du segment correspondant :

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['site de documentation']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## Troncature du contenu

`max-length` tronque au-delà de la limite et ajoute des points de suspension (après troncature, les mots-clés participent toujours au découpage) ; ne pas le transmettre ou passer `null` signifie aucune troncature :

```xml
<lh-highlight content="{{longText}}" keywords="{{['bibliothèque de composants']}}" max-length="{{12}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte | `string` | `''` |
| keywords | Mots-clés (tableau ou chaîne unique) | `string \| string[]` | `[]` |
| case-sensitive | Sensible à la casse (par défaut, correspondance après normalisation en minuscules) | `boolean` | `false` |
| highlight-class | Nom de classe personnalisé de la marque (ajouté après `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Style en ligne personnalisé de la marque | `string` | `''` |
| max-length | Longueur maximale du contenu (tronqué avec points de suspension au-delà ; `null` = aucune troncature) | `number \| null` | `null` |
| highlight-label | Étiquette d'accessibilité (si non transmise, résume les 40 premiers caractères du contenu affiché) | `string` | `''` |

## Accessibilité

Le nœud racine porte `aria-role="text"` + `aria-label` : l'étiquette personnalisée (`highlight-label`) est prioritaire ; par défaut, résume les 40 premiers caractères du contenu affiché (après troncature). Le composant ne produit aucun événement.

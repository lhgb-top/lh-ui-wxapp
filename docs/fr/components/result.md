# Résultat

Page de retour de résultat : icône d'état + titre + sous-titre + zone
supplémentaire (emplacement par défaut) ; les noms de classe et les icônes par
défaut passent tous par les fonctions pures de share core (sources de vérité
`getResultClassNames` / `getResultIconName`).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">Envoi réussi</div>
      <div class="lh-result__subtitle">Votre demande a été soumise, l'examen sera terminé sous 3 jours ouvrés</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">Échec de l'envoi</div>
      <div class="lh-result__subtitle">Problème réseau, veuillez réessayer plus tard</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-result
  status="success"
  title="Envoi réussi"
  sub-title="Votre demande a été soumise, l'examen sera terminé sous 3 jours ouvrés"
>
  <lh-button type="primary" bind:click="onBack">Retour à l'accueil</lh-button>
</lh-result>
```

## Quatre états

```xml
<lh-result status="success" title="Succès"></lh-result>
<lh-result status="warning" title="Attention"></lh-result>
<lh-result status="info" title="Information"></lh-result>
<lh-result status="error" title="Erreur"></lh-result>
```

En l'absence d'`icon` transmis, l'icône par défaut est déterminée par repli selon l'état
(check / warning / error / info, source de vérité share `getResultIconName`).

## Icône personnalisée

`icon` prend le nom d'un glyphe de l'icon-map (une chaîne vide = aucune icône) :

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="Icône personnalisée"></lh-result>
<lh-result status="success" icon="" title="Sans icône"></lh-result>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| status | État `success` / `warning` / `info` / `error` | string | `info` |
| icon | Nom de l'icône personnalisée (glyphe de l'icon-map ; une chaîne vide = aucune icône) | string | — |
| icon-size | Taille de police de l'icône (px) | number | `64` |
| title | Titre | string | `''` |
| sub-title | Sous-titre | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Zone supplémentaire (boutons d'action, etc.) |

## Dégradations sur l'app

- Les icônes ne prennent en charge que les glyphes iconfont (sous-ensemble disponible
  dans le MP de la collection d'icônes share) ; un `icon` personnalisé doit être un nom
  de glyphe de l'icon-map, sinon le rendu est un glyphe vide.
- Les attributs aria ne sont pas pris en charge (canal d'attributs d'accessibilité du MP).

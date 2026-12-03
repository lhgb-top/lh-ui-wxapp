# Barre de progression

Affiche la progression d'une opération : piste linéaire + texte de pourcentage.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## États

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

Lorsque `percentage` atteint 100, l'état `success` est appliqué automatiquement.

## Couleur et épaisseur personnalisées

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| percentage | Pourcentage de progression (0-100, clamp automatique) | number | `0` |
| type | Type (`circle` dégradé en `line` sur ce terminal) | string | `line` |
| status | État (`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | Couleur de la barre (chaîne ; la forme fonction n'est pas prise en charge sur ce terminal) | string | — |
| stroke-width | Épaisseur du trait (px) | number | `6` |
| width | Largeur de la zone de dessin circle (non utilisée en forme line) | number | `126` |
| show-text | Afficher le texte | boolean | `true` |

::: tip Notes de plateforme
Les templates de Mini Program ne prennent pas en charge SVG : `type="circle"` est dégradé en rendu
line (identique au terminal Mini Program d'uniapp) ; le formatage personnalisé du texte (`format`)
et la couleur sous forme de fonction (`color`) ne sont pas pris en charge car la liaison de
données ne peut pas transmettre de fonction.
:::

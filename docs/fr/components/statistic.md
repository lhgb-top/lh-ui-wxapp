# Statistique

Affiche des valeurs statistiques : titre, préfixe, valeur formatée avec précision et
suffixe.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">Utilisateurs actifs</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">Chiffre d'affaires</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">M</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-statistic title="Utilisateurs actifs" value="1234567"></lh-statistic>
<lh-statistic title="Chiffre d'affaires" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## Très grands nombres

Lorsque `value` est une chaîne de chiffres purs, c'est le chemin du formatage des
chaînes qui est emprunté : la précision est préservée même au-delà de
`Number.MAX_SAFE_INTEGER` :

```xml
<lh-statistic title="Compteur d'identifiants Snowflake" value="9007199254740993"></lh-statistic>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre (ligne au-dessus de la valeur) | string | — |
| value | Valeur statistique (une chaîne peut porter des très grands nombres) | string / number | `0` |
| precision | Précision de la valeur (nombre de décimales) | number | `0` |
| separator | Séparateur des milliers (une chaîne vide désactive le regroupement) | string | `,` |
| prefix | Préfixe (par ex. ¥) | string | — |
| suffix | Suffixe (par ex. une unité) | string | — |

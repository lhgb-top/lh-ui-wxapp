# Sélecteur de date

Sélection de date : le panneau est une vue autodessinée à trois vues (grille de dates à 7 colonnes ⇄ 12 cases pour les mois ⇄ 12 cases pour les années, le clic sur le titre permettant de descendre niveau par niveau), portée par `lh-root-portal` + mesure sur deux images + calque masquant transparent au sein de la page. La génération du calendrier et le formatage passent par les fonctions pures de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">à</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">Date de fin</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">Novembre 2026</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">Dim</span>
        <span class="lh-date-picker-panel__weekday">Lun</span>
        <span class="lh-date-picker-panel__weekday">Mar</span>
        <span class="lh-date-picker-panel__weekday">Mer</span>
        <span class="lh-date-picker-panel__weekday">Jeu</span>
        <span class="lh-date-picker-panel__weekday">Ven</span>
        <span class="lh-date-picker-panel__weekday">Sam</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">Aujourd'hui</span>
        <span class="lh-date-picker-panel__btn">Valider</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Soumission en deux temps : une sélection dans le panneau passe d'abord en zone tampon, et ce n'est qu'au clic sur « Valider » que la valeur est soumise (cohérent avec plus / uniapp) ; en mode mois / année, le clic sélectionne et ferme immédiatement.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée (Date / couple d'intervalle / null) | Date \| Date[] \| null | `null` |
| mode | Mode `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | Taille | string | `''` |
| disabled | Désactivé | boolean | `false` |
| clearable | Possibilité d'effacer | boolean | `true` |
| placeholder | Espace réservé (généré à partir de format en l'absence de valeur) | string | `''` |
| format | Format d'affichage (jetons à largeur fixe `yyyy` / `MM` / `dd`) | string | `yyyy-MM-dd` |
| readonly | Lecture seule | boolean | `false` |
| range-separator | Séparateur d'intervalle | string | `至` |

## Dégradations de la plateforme

- `datetime` / `range` ne sont que des réservations de type, conformément au registre de famille P-08 (la transmission externe d'une valeur d'intervalle ne provoque aucun remplacement) ; `cellClassName` / `disabledDate` / `minDate` / `maxDate` sont des props de type fonction / Date, non transmissibles via properties, donc non intégrés
- La navigation au clavier n'est pas intégrée (pas d'événements clavier en MP) ; les textes de la barre inférieure proviennent de share locales (`datepicker.today` / `datepicker.confirm`), basculés via `<lh-config-provider locale="en-US">` ou `setLhConfig({ locale })` ; si la langue n'est pas trouvée, retour au filet de sécurité en chinois

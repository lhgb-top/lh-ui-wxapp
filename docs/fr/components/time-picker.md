# Sélecteur d'heure

Sélection de l'heure : trois colonnes `scroll-view` heures / minutes / secondes (la
colonne des secondes n'est rendue que si `format` contient `ss`), `scroll-into-view`
positionne l'ancre sur l'élément actuellement sélectionné ; porté par `lh-root-portal` +
mesure sur deux images + masque transparent incorporé à la page. La génération des
colonnes / le formatage / la validation relèvent des fonctions pures de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Heure</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Minute</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Seconde</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">Confirmer</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Soumission en deux étapes : la sélection dans une colonne s'applique directement (le
panneau reste ouvert), la validation se fait en cliquant sur « Confirmer ».

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée (Date ; null si non sélectionnée) | Date \| null | `null` |
| size | Taille | string | `''` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `true` |
| placeholder | Espace réservé (généré selon format en l'absence de valeur) | string | `''` |
| format | Format de l'heure (la colonne des secondes ne s'affiche que s'il contient ss) | string | `HH:mm:ss` |
| readonly | Lecture seule | boolean | `false` |
| start | Heure de début (intersection avec 0~23) | number | `0` |
| end | Heure de fin | number | `24` |
| step-hour | Pas de la colonne des heures | number | `1` |
| step-minute | Pas de la colonne des minutes | number | `1` |
| step-second | Pas de la colonne des secondes | number | `1` |

## Dégradations sur l'app

- `arrowControl` (pas à pas par flèches) et la navigation au clavier ne sont pas
  implémentés (pas d'événements clavier sur MP ; le défilement est laissé au défilement
  natif de scroll-view)
- `disabledHours` / `disabledMinutes` / `disabledSeconds` sont des props fonctions, elles
  ne peuvent pas traverser les properties et ne sont pas implémentées (la plage horaire
  `start` / `end` reste en vigueur)
- Les libellés de la barre inférieure passent par les locales de share
  (`timepicker.now` / `timepicker.confirm`), basculés via
  `<lh-config-provider locale="en-US">` ou `setLhConfig({ locale })`, avec repli sur le
  chinois si la langue n'est pas trouvée

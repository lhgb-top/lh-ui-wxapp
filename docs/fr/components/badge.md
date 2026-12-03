# Badge

Badge apparaissant en haut à droite d'un contenu : nombre, point ou texte.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Messages</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Plafond</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Point</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-badge value="12"><lh-button size="small">Messages</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">Plafond</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">Point</lh-button></lh-badge>
<lh-badge content="Nouveau"><lh-button size="small">Texte</lh-button></lh-badge>
```

## Couleur sémantique et masquage

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

Lorsque la valeur vaut 0, le badge est masqué par défaut ; `show-zero` force
l'affichage ; `hidden` le masque sans condition.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Couleur sémantique (default / primary / success / warning / danger / info) | string | `danger` |
| value | Valeur du badge (un nombre au-delà de max affiche `max+` ; une chaîne est affichée telle quelle) | string / number | — |
| size | Taille (small / large ; chaîne vide = taille par défaut) | string | — |
| max | Valeur de plafond numérique | number | `99` |
| is-dot | Forme de point | boolean | `false` |
| hidden | Masquer le badge | boolean | `false` |
| show-zero | Afficher lorsque la valeur vaut 0 | boolean | `false` |
| content | Texte personnalisé (prioritaire sur value) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu marqué par le badge |

## Dégradations sur l'app

- Le décalage `offset` est temporairement suspendu (pas de canal de décalage de
  positionnement reliable sur l'app, le badge est rendu à son positionnement par
  défaut ; conforme à la matrice des capacités de plateforme de
  `docs/guide/platform.md`)

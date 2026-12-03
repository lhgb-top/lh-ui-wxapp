# Séparateur

Séparateur permettant de délimiter le contenu, sous forme horizontale / verticale et avec texte.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Chapitre 1</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Chapitre 2</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## Avec texte

> Différence sur cette plateforme : les côtés vue3 / uniapp portent le texte via le slot par défaut ; une Mini Program ne pouvant pas détecter si le slot a du contenu, la prop équivalente sur cette plateforme est `text`, et le contenu du slot est concaténé puis affiché à la suite du texte.

```xml
<lh-divider text="Chapitre 1"></lh-divider>
<lh-divider text="Aligné à gauche" label-position="left"></lh-divider>
<lh-divider text="Pointillés" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| direction | Direction (horizontal / vertical) | string | `horizontal` |
| dashed | Trait pointillé | boolean | `false` |
| text | Texte (forme équivalente sur cette plateforme, voir la note de différence ci-dessus) | string | — |
| label-position | Alignement du texte (left / center / right) | string | `center` |
| border-style | Style de bordure (dashed / dotted), prioritaire sur dashed | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu ajouté après le texte de text (une Mini Program ne pouvant pas détecter le contenu du slot, utilisez la prop text pour le texte principal) |

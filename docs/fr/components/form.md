# Formulaire

Composant conteneur : enveloppe les `lh-form-item` pour fournir l'alignement des étiquettes / le contexte de validation ; les règles de validation passent par la fonction pure `validateFormField` de share. La liaison des champs du formulaire est transmise via le registre relations, sans provide/inject.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Nom</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Nom</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Quantité</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">Remarque</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">Remarque</span><input class="lh-input__inner" style="width: 100%;" placeholder="Facultatif"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="Nom" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="Quantité">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">Soumettre</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: "Veuillez saisir un nom", trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: "Validation réussie", icon: 'success' }))
      .catch(() => wx.showToast({ title: "Échec de la validation", icon: 'none' }))
  },
})
```

Les méthodes sont exposées via `selectComponent` : `validate()` / `validateField(prop)` / `resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model | Objet de données du formulaire (validation liée à la prop du form-item) | object | `{}` |
| rules | Règles de validation (la clé est le nom de la prop) | object | `{}` |
| label-position | Position de l'étiquette `right` / `left` / `top` | string | `right` |
| label-width | Largeur de l'étiquette (un nombre est complété par px) | string \| number | `''` |
| inline | Formulaire en ligne | boolean | `false` |

## Dégradations sur l'app

- Aligné avec uniapp : la validation passe intégralement par les fonctions pures de share core, zéro copie dans ce dépôt
- Aucun événement émis : le résultat de la validation est porté par la vue `__error` du form-item

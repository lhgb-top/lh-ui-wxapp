# FormItem (élément de formulaire)

Plus petite unité d'un formulaire : étiquette (astérisque obligatoire comprise) + zone de contenu + message d'erreur. Le contexte est transmis par le parent `lh-form` via relations (position de l'étiquette / style de l'étiquette / model) ; les `rules` propres à l'élément sont fusionnées avec les rules de niveau form puis passent par `validateFormField` de share.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">Nom<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">Nom</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">E-mail<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">E-mail</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">Le format de l'e-mail est incorrect</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="Nom" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| prop | Nom du champ (correspond à la clé du model / des rules de form) | string | `''` |
| label | Texte de l'étiquette | string | `''` |
| required | Astérisque obligatoire (si non transmis, déduit d'après la règle required) | boolean \| string | `''` |
| rules | Règles de validation de cet élément (fusionnées avec les rules de form, les siennes priment) | array | `[]` |

## Dégradations sur l'app

- Le message d'erreur est déclenché par la diffusion de `validate` du form ; le form-item lui-même n'offre pas d'entrée de validation autonome

# Panneau repliable

Replie des zones de contenu au sein de panneaux repliables. La permutation des clés actives, le mode accordéon et les noms de classe des éléments passent tous par les fonctions pures de share core (sources de vérité `toggleCollapseKey` / `getCollapseItemClassNames`).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Cohérence Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">Cohérent avec la vie réelle : conserver la cohérence avec les processus et la logique de la vie réelle, suivre le langage et les concepts familiers des utilisateurs.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Retour d'information Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="Cohérence Consistency" name="1">
    Cohérent avec la vie réelle : suivre le langage et les concepts familiers des utilisateurs.
  </lh-collapse-item>
  <lh-collapse-item title="Retour d'information Feedback" name="2">
    Contrôle du retour d'information : permettre à l'utilisateur de percevoir clairement ses propres actions grâce au style de l'interface et aux animations d'interaction.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('Clés actives :', event.detail?.value ?? [])
  },
})
```

Sémantique non contrôlée : lorsque `model-value` est non vide, le mode contrôlé s'applique ; sinon l'état interne est initialisé à partir de `default-active-keys` ; une permutation déclenche à la fois `update:model-value` et `change`.

## Accordéon

Lorsque `accordion` est activé, un seul élément actif est conservé à la fois (tout replier est autorisé) :

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="Premier élément" name="1">Contenu 1</lh-collapse-item>
  <lh-collapse-item title="Deuxième élément" name="2">Contenu 2</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` est le texte de repli du titre (le slot `title` est prioritaire) ; `name` est la clé unique de l'élément, en l'absence de valeur le numéro d'ordre relations sert de repli ; `disabled` désactive la permutation.

## Props —— Collapse

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Clés actives contrôlées (valeur unique ou tableau ; le mode contrôlé s'applique lorsque non vide) | string / number / array | `[]` |
| accordion | Accordéon (un seul élément actif à la fois, zéro élément actif autorisé) | boolean | `false` |
| default-active-keys | Clés actives initiales (valeur initiale de l'état interne en sémantique non contrôlée) | array | `[]` |

## Props —— CollapseItem

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre (texte de repli du slot title) | string | `''` |
| disabled | Désactivé (permutation impossible) | boolean | `false` |
| name | Clé unique (en l'absence de valeur, repli sur le numéro d'ordre relations) | string / number | — |

## Événements —— Collapse

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Les clés actives changent | `{ value }` |
| change | Les clés actives changent | `{ value }` |

## Événements —— CollapseItem

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:click | Clic sur l'en-tête (non déclenché à l'état désactivé) | `{ key }` |

## Slots —— CollapseItem

| Slot | Description |
| --- | --- |
| default | Contenu repliable |
| title | Titre (repli sur la prop title) |

## Dégradations de la plateforme

- L'animation de transition de hauteur n'est pas intégrée : share réalise la transition de hauteur sans mesure JS via l'astuce `grid-template-rows` 0fr/1fr, mais sur cette plateforme la zone de contenu s'ouvre et se ferme directement par `wx:if` (sans animation) ; la classe de modificateur de rotation de la flèche est bien appliquée
- Les attributs aria ne sont pas intégrés (pas de canal d'attributs d'accessibilité en MP)

# Téléversement

Téléversement de fichiers : le clic sur la zone de déclenchement appelle le sélecteur
natif (garde d'existence de `wx.chooseMedia`, repli sur `chooseImage` / `chooseVideo`
pour les anciennes bibliothèques de base), la liste des fichiers est auto-dessinée
(nom / taille / barre de progression / état / retrait). La normalisation d'accept et la
validation de taille / de nombre / de type passent toutes par les fonctions pures de
share core.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">Cliquez pour téléverser</span>
      <div class="lh-upload__hint">Seuls les fichiers image/* sont acceptés, dans la limite de 5 Mo</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">Image d'exemple.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">Téléversement en cours.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">Fichier trop volumineux.mov</span>
        <span class="lh-upload__file-error">Le fichier dépasse la limite de taille</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-upload accept="{{['image/*']}}" multiple="{{true}}" max-count="{{3}}" bind:change="onChange"></lh-upload>
```

```ts
Page({
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('files', event.detail?.files)
  },
})
```

Lorsque `action` est non vide, le téléversement intégré `wx.uploadFile` est utilisé
(multipart, progression pilotée par `onProgressUpdate`) ; à vide, seul l'événement
`change` est émis et le téléversement est à la charge de l'utilisateur.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| multiple | Sélection multiple | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| accept | Types acceptés (`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | Limite de taille (en octets) | number | `5242880` |
| max-count | Limite du nombre de fichiers (0 = illimité) | number | `0` |
| action | Adresse de téléversement (à vide, le téléversement est à la charge de l'utilisateur) | string | `''` |
| name | Nom du champ de formulaire du fichier | string | `file` |
| header | En-têtes de requête supplémentaires | object | `null` |
| form-data | Champs de formulaire supplémentaires | object | `null` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement de la liste des fichiers | `{ files }` |
| success | Téléversement réussi d'un fichier | `{ file }` |
| error | Échec du téléversement d'un fichier | `{ file, reason }` |
| remove | Retrait d'un fichier | `{ uid }` |

## Dégradations sur l'app

- Le glisser-déposer `drag` n'est pas implémenté (pas de glisser-déposer HTML5 sur MP) ;
  la prop fonction `request` du terminal uniapp ne peut pas traverser les properties (la
  liaison de données WXML ne supporte que des données simples), remplacée par les props
  déclaratives `action` / `name` / `header` / `form-data` pilotant le téléversement intégré
- Liste blanche de domaines : le domaine cible d'`action` doit être enregistré parmi les
  domaines légaux d'uploadFile dans « Domaines serveurs » de la plateforme publique
  WeChat, sinon la requête est bloquée sur un appareil réel ; les règles d'accept hors
  médias sont converties vers le type de média le plus proche, puis le refus est appliqué
  par `isFileRejected` de share ; les libellés restent en chinois

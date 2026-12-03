# Carga de archivos

Carga de archivos: al pulsar el área del disparador se abre el selector nativo
(guardián de existencia de `wx.chooseMedia`; las bases de datos antiguas
retroceden a `chooseImage` / `chooseVideo`); la lista de archivos se dibuja por
sí misma (nombre / tamaño / barra de progreso / estado / eliminar). La
normalización de accept y la validación de tamaño / cantidad / tipo pasan por
funciones puras de share core.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">Pulsar para subir</span>
      <div class="lh-upload__hint">Solo se pueden subir archivos image/*, de no más de 5MB</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">imagen-de-ejemplo.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">subiendo.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">archivo-gigante.mov</span>
        <span class="lh-upload__file-error">El archivo supera el límite de tamaño</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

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

Si `action` no está vacío, se usa el `wx.uploadFile` integrado (multipart; el
progreso lo impulsa `onProgressUpdate`); si está vacío, solo se emite `change` y
quien lo usa realiza la subida por su cuenta.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| multiple | Selección múltiple | boolean | `false` |
| disabled | Desactivado | boolean | `false` |
| accept | Tipos aceptados (`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | Límite superior de tamaño (bytes) | number | `5242880` |
| max-count | Límite superior de cantidad (0, sin límite) | number | `0` |
| action | Dirección de subida (si está vacía, quien lo usa sube por su cuenta) | string | `''` |
| name | Nombre del campo de formulario del archivo | string | `file` |
| header | Cabeceras de solicitud adicionales | object | `null` |
| form-data | Campos de formulario adicionales | object | `null` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio de la lista de archivos | `{ files }` |
| success | Un archivo se ha subido con éxito | `{ file }` |
| error | Fallo en la subida de un archivo | `{ file, reason }` |
| remove | Archivo eliminado | `{ uid }` |

## Degradación en el dispositivo

- El arrastre `drag` no está disponible (MP no dispone de arrastre de HTML5);
  el prop de función `request` del lado de uniapp no se puede transmitir a
  través de properties (el enlace de datos de WXML solo admite datos simples),
  por lo que se pasa a los props declarativos `action` / `name` / `header` /
  `form-data` que impulsan la subida integrada
- Lista blanca de dominios: el dominio objetivo de `action` debe estar
  registrado en los dominios legítimos de uploadFile de «dominios del servidor»
  de la plataforma pública de WeChat; de lo contrario, la solicitud será
  interceptada en el dispositivo real; las reglas accept que no son de medios se
  mapean al tipo de medio más cercano y luego las rechaza `isFileRejected` de
  share como anclaje; los textos están fijados en chino

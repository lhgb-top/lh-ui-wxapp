# Upload

File upload: tapping the trigger area brings up the native picker (an existence guard on
`wx.chooseMedia`, falling back to `chooseImage` / `chooseVideo` on older base libraries), and
the file list is self-drawn (name / size / progress bar / status / remove). accept normalization
and size / count / type validation all run through share core pure functions.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">Click to upload</span>
      <div class="lh-upload__hint">Only image/* files can be uploaded, up to 5MB</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">sample-image.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">uploading.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">oversized-file.mov</span>
        <span class="lh-upload__file-error">File exceeds the size limit</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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

When `action` is not empty, the built-in `wx.uploadFile` is used (multipart, progress driven by
`onProgressUpdate`); when it is empty, only `change` is emitted and the consumer handles the
upload.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| multiple | Multi-select | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| accept | Accepted types (`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | Size upper limit (bytes) | number | `5242880` |
| max-count | Count upper limit (0 means unlimited) | number | `0` |
| action | Upload URL (when empty, the consumer handles the upload) | string | `''` |
| name | File form field name | string | `file` |
| header | Extra request headers | object | `null` |
| form-data | Extra form fields | object | `null` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | File list change | `{ files }` |
| success | Single file upload succeeded | `{ file }` |
| error | Single file upload failed | `{ file, reason }` |
| remove | File removed | `{ uid }` |

## On-device degradation

- `drag` drag-and-drop is not adopted (MP has no HTML5 drag and drop); the uniapp platform's
  `request` function prop cannot be passed across properties (WXML data binding supports only
  simple data), so it is replaced with the `action` / `name` / `header` / `form-data`
  declarative props driving the built-in upload
- Domain whitelist: the `action` target domain must be registered under the uploadFile allowed
  domains in the WeChat Official Platform "Server domains", otherwise real-device requests will
  be blocked; non-media accept rules are mapped to the nearest media type and then rejected by
  the share `isFileRejected` fallback; the copy is fixed Chinese

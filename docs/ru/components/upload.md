# Загрузка файлов

Загрузка файлов: нажатие на область триггера вызывает системный выбор
(`wx.chooseMedia` с проверкой существования, для старых базовых библиотек
откат на `chooseImage` / `chooseVideo`), список файлов отрисовывается
самостоятельно (имя / размер / индикатор прогресса / состояние / удаление).
Нормализация accept, проверки размера / количества / типа — полностью через
чистые функции share core.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">Нажмите для загрузки</span>
      <div class="lh-upload__hint">Можно загружать только файлы image/* размером не более 5 МБ</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">пример.png</span>
        <span class="lh-upload__file-size">128 КБ</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">загрузка.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">слишком-большой-файл.mov</span>
        <span class="lh-upload__file-error">Файл превышает ограничение размера</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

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

При непустом `action` включается встроенная загрузка `wx.uploadFile`
(multipart, прогресс управляется `onProgressUpdate`); если пусто —
генерируется только `change`, загрузку выполняет потребитель.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| multiple | Множественный выбор | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| accept | Принимаемые типы (`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | Ограничение размера (байты) | number | `5242880` |
| max-count | Ограничение количества (0 — без ограничений) | number | `0` |
| action | Адрес загрузки (если пусто — загрузку выполняет потребитель) | string | `''` |
| name | Имя поля формы файла | string | `file` |
| header | Дополнительные заголовки запроса | object | `null` |
| form-data | Дополнительные поля формы | object | `null` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| change | Изменение списка файлов | `{ files }` |
| success | Успешная загрузка одного файла | `{ file }` |
| error | Ошибка загрузки одного файла | `{ file, reason }` |
| remove | Удаление файла | `{ uid }` |

## Платформенная деградация

- `drag` (перетаскивание) не поддерживается (в MP нет HTML5 drag-and-drop);
  функциональный prop `request` из uniapp нельзя передать через properties
  (привязка данных WXML поддерживает только простые данные) — вместо этого
  встроенная загрузка управляется декларативными props `action` / `name` /
  `header` / `form-data`
- Белый список доменов: целевой домен `action` должен быть зарегистрирован
  среди разрешённых доменов uploadFile в разделе «Серверные домены»
  публичной платформы WeChat, иначе запрос на реальном устройстве будет
  заблокирован; правила accept для немедиа-типов отображаются на ближайший
  медиа-тип и отклоняются функцией share `isFileRejected`; тексты
  зафиксированы на китайском

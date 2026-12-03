# Список

Автоматическая загрузка при достижении низа (поток постраничной подгрузки):
носитель — `scroll-view` (`scroll-y` + `lower-threshold` + `bindscrolltolower`),
конечный автомат и порог достижения низа потребляют
`@lh-ui/share/lib/core/list/logic`; индикатор loading встроен как `lh-spinner`,
тексты finished / error идут из языкового пакета share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Пейзаж, первая запись</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Цветы и птицы, вторая запись</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Фигуры, третья запись</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">Больше нет записей</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Платформенные отличия (зарегистрировано)**: носитель прокрутки — собственный
> `scroll-view` компонента (проп `height` задаёт высоту контейнера); сценарии
> страничной прокрутки управляются страницей использования через её
> `onReachBottom` (компонент работает в управляемом режиме). `empty-text` и
> слот empty на этом конце не работают, так как подсчёт содержимого недоступен
> (время выполнения мини-программы не получает список дочерних узлов слота по
> умолчанию); при необходимости пустого состояния используйте `finished` и
> собственный рендер `lh-empty`.

## Базовое использование

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Пейзаж, первая запись', 'Цветы и птицы, вторая запись'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Данные получены: добавляем записи и ставим loading=false; когда всё загружено — finished=true; при неудаче — error=true
      this.setData({ items: this.data.items.concat(['Фигуры, третья запись']), loading: false })
    }, 800)
  },
})
```

## Повтор при ошибке

В состоянии `error` внизу рендерится «Ошибка загрузки, нажмите, чтобы повторить»;
после нажатия компонент отписывает `update:error` и заново вызывает
`load` (сторона использования тянет данные).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| loading | Загрузка (внизу рендерится слот loading, в это время повторное достижение низа не срабатывает) | `boolean` | `false` |
| finished | Всё загружено (внизу рендерится «Больше нет записей», слушатель достижения низа останавливается) | `boolean` | `false` |
| error | Ошибка загрузки (внизу рендерится вход повтора, нажатие заново вызывает load) | `boolean` | `false` |
| offset | Упреждение достижения низа в px (отображается на lower-threshold scroll-view) | `number` | `100` |
| immediate-check | Сразу после монтирования проверить один раз (при первом экране возможно достижение низа — load срабатывает напрямую) | `boolean` | `true` |
| height | Высота контейнера прокрутки в px (0 = не задавать, отдать ограничение контейнеру стороны использования) | `number` | `0` |
| empty-text | Текст пустого состояния (на этом конце не работает, место сохранено только по контракту) | `string` | — |
| aria-label | Имя доступности | `string` | — |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| load | Достижение низа (или попадание при немедленной проверке при монтировании): после загрузки данных стороной использования обновляются loading/finished/error | — |
| update:error | Отписывается при нажатии повтора в состоянии error (`{ value: false }`) | `{ value }` |

## Slots

| Имя | Описание |
| --- | --- |
| default (по умолчанию) | Содержимое записей списка |
| loading | Индикатор загрузки (по умолчанию `lh-spinner`) |
| finished | Подсказка о достижении конца (по умолчанию «Больше нет записей» из языкового пакета) |
| error | Подсказка об ошибке (по умолчанию «Ошибка загрузки, нажмите, чтобы повторить», нажатие заново вызывает load) |

## Доступность

Корневой узел `aria-role="feed"`; если `aria-label` не передан, резервное
озвучивание по состоянию генерируется функцией share core `getListAria`
(загрузка / конец / повтор при ошибке).

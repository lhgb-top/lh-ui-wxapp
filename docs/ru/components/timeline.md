# Лента времени

Вертикальное отображение потока событий: каждый узел состоит из точки, метки
времени и содержимого.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">Релиз версии 0.1.0</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">Поставка пакета отображения данных M-w6</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">Релиз версии 0.1.0</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">Поставка пакета отображения данных M-w6</lh-timeline-item>
</lh-timeline>
```

## Семантические типы и полые узлы

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">Начало основного потока</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">Проверка пройдена</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">Предупреждение об ограничении нагрузки</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">Откат завершён</lh-timeline-item>
</lh-timeline>
```

## Чередующийся режим

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="Слева">Первый элемент слева</lh-timeline-item>
  <lh-timeline-item timestamp="Справа">Второй элемент справа</lh-timeline-item>
</lh-timeline>
```

Чередующаяся сторона вычисляется контейнером автоматически через relations
(элементы с нечётным индексом прижимаются вправо), у последнего элемента ось
убирается автоматически.

## Timeline.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| mode | Режим раскладки (`left` / `alternate`) | string | `left` |

## Timeline-item.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| timestamp | Текст метки времени | string | — |
| type | Семантический тип узла (`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | Полый узел | boolean | `false` |

## Timeline-item.slots

| Слот | Описание |
| --- | --- |
| default | Содержимое узла |
| dot | Содержимое пользовательской точки |

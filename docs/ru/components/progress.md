# Индикатор выполнения

Показывает ход операции: линейная дорожка + текст с процентами.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## Состояния

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

При достижении `percentage` 100 автоматически считается `success`.

## Пользовательские цвет и толщина линии

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| percentage | Процент выполнения (0-100, автоматически клампится) | number | `0` |
| type | Тип (`circle` на платформе деградирует до `line`) | string | `line` |
| status | Состояние (`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | Цвет индикатора (строка; функция на платформе не поддерживается) | string | — |
| stroke-width | Толщина линии (px) | number | `6` |
| width | Ширина холста circle (в форме line не используется) | number | `126` |
| show-text | Показывать текст | boolean | `true` |

::: tip Платформенная деградация
Шаблоны мини-программы не поддерживают SVG, `type="circle"` деградирует до
линейного рендеринга (как и на стороне мини-программы uniapp);
пользовательское форматирование текста (`format`) и цвет в виде функции
(`color`) не поддерживаются, так как привязка данных не может передавать
функции.
:::

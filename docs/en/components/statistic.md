# Statistic

Displays statistical figures: title, prefix, precision-formatted value and suffix.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">Active users</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">Transaction volume</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">million</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-statistic title="Active users" value="1234567"></lh-statistic>
<lh-statistic title="Transaction volume" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## Very large numbers

When `value` is a plain numeric string, formatting goes through the string path, so precision is
not lost even beyond `Number.MAX_SAFE_INTEGER`:

```xml
<lh-statistic title="Snowflake ID count" value="9007199254740993"></lh-statistic>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (the line above the value) | string | — |
| value | Statistical value (a string can carry very large numbers) | string / number | `0` |
| precision | Numeric precision (number of decimal places) | number | `0` |
| separator | Thousands separator (an empty string disables grouping) | string | `,` |
| prefix | Prefix (e.g. ¥) | string | — |
| suffix | Suffix (e.g. a unit) | string | — |

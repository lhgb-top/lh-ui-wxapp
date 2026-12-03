# IndexBar

Contacts-style index bar: an alphabetical index on the right + group anchor positioning. The scroll-spy
activation computation (`resolveActiveIndex`) and the touch computation (`hitIndexBar`) all consume the
pure logic of `@lh-ui/share/lib/core/index-bar/logic`. This end's scroll container is the component's own
self-rendered scroll-view (`scroll-into-view` anchor positioning + `bindscroll` driving the scroll-spy;
anchor measurement goes through createSelectorQuery in the component scope).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Abai</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Ahuang</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Bozhou</div>
      <div style="padding:10px 0;">Bohe</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform difference (registered)**: on this end anchor positioning is uniformly scroll-into-view, and
> anchor measurement goes through createSelectorQuery (component scope); the web trio uses DOM
> scrollTo; uniapp also uses a scroll-view container; see alipay's docs for that platform.

## Basic usage

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Custom highlight color

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>Jia-yi</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>Yi-yi</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>Bing-yi</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index-list | Index item array (defaults to the 26 items A–Z when omitted; an empty array renders no sidebar) | `string[] \| null` | A-Z |
| sticky | Group header sticks to the top (registered: this end keeps the CSS behavior) | `boolean` | `true` |
| sticky-offset-top | Sticky offset in px (for the navbar placeholder) | `number` | `0` |
| highlight-color | Active index highlight color (falls back to the indexBar.highlightColor token when omitted) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Tap / touch a sidebar index item | `{ index: string }` |

## Slots

| Slot | Description | Callback |
| --- | --- | --- |
| default | Group content (lh-index-bar-group / lh-index-bar-item pairs) | — |
| item | Custom index item rendering | `index` |

## LhIndexBarGroup Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Group index key (aligned with an indexList item, required) | `string` | — |

## LhIndexBarItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| disabled | Disabled (reduced contrast) | `boolean` | `false` |

## Accessibility

The root node carries `aria-role="navigation"` + `aria-label="Index bar"`.

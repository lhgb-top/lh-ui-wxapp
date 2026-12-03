# Tooltip 툴팁

대상 요소를 탭 / 길게 누르면 텍스트 툴팁을 띄웁니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">이것은 툴팁 안내 문구입니다</span>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tooltip content="이것은 툴팁 안내 문구입니다" placement="top">
  <lh-button size="small">상단 툴팁</lh-button>
</lh-tooltip>
```

탭과 길게 누르기는 동일한 표시/숨김 수문을 거칩니다; 트리거 루트는
inline-block으로 고정되어 콘텐츠 너비로 수축합니다.

## 최대 너비

```xml
<lh-tooltip content="문구가 길면 max-width로 압축하여 줄바꿈합니다." max-width="160"></lh-tooltip>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 문구 | string | — |
| placement | 표시 방향(share 12방위) | string | `top` |
| trigger | 트리거 방식(이 플랫폼: click / 길게 누르기; hover는 탭으로 강등) | string | `click` |
| max-width | 최대 너비 | string / number | — |
| disabled | 비활성화 | boolean | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| visible-change | 표시/숨김 변화(단일 이벤트, show/hide 분리 아님) | `{ visible }` |

::: tip 플랫폼 내 차이
effect는 dark로 고정(uniapp 플랫폼과 동일); 표시/숨김 지연은 H5 hover/focus에만
적용되고 click은 즉시 반응합니다.
:::

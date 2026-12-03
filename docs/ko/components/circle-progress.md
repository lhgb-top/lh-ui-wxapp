# CircleProgress 원형 진행률

원형 진행률 표시: 트랙 원 + 진행률 호 + 원 내부의 백분율 문구로, 작업 진행률, 할당량 사용량,
로딩 비율 등 시나리오에 활용됩니다. 완전히 제어되며 이벤트가 없습니다: 진행률은 전적으로
`model-value`로 구동됩니다.

> **플랫폼 차이(등록)**: 이 플랫폼은 **canvas 2d 형태**입니다. 미니 프로그램 템플릿은 SVG를
> 지원하지 않으며(share circle-progress의 SVG 형태는 web 환경 대상), 트랙 원과 진행률 호는
> share core의 `drawCircleTrack` / `drawCircleArc`가 `<canvas type="2d">`에 직접 그립니다
> (컨텍스트 획득 방식은 lh-chart과 일치: SelectorQuery `.node()` + dpr 폴백
> 저장). 원 내부 문구는 절대 위치 view로 덮습니다(`lh-circle-progress__text`),
> 텍스트가 자연스럽게 또렷해지도록 보장합니다. wxml은 함수를 호출할 수 없기에
> 문구 / 클래스명 / 접근성 속성은 logic 계층 `createLhCircleProgressViewState`가
> 미리 계산한 뒤 템플릿에 직접 전달합니다. `format`은 함수 속성이며
> 미니 프로그램은 함수 속성을 지원하지 않기에 **이 플랫폼에서는 구현하지 않습니다**.
> 문구 포맷은 사용자가 text 값을 직접 덮어씌우세요(슬롯화 또는 컴포넌트를 한 번 더
> 감싸는 방식), 기본 문구는 반올림된 백분율입니다.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="원형 진행률 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="그라데이션 원형 진행률 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

`model-value`는 0-100의 백분율입니다(음수 / 100 초과는 share `clampPercent`가 클램프):

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## 그라데이션 색상 그룹

`color`에 배열을 전달하면 양끝이 그라데이션 끝점이 됩니다(canvas 2d 선형 그라데이션, 대각선 방향):

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## 크기 / 테두리 / 사용자 정의 색상

`size`는 원 지름(canvas 너비/높이), `stroke-width`는 테두리 두께;
`track-color`로 트랙 색상을 사용자 정의하며, 미전달 시 플랫폼 내 폴백 색상을 사용합니다
(styles 토큰과 동일 출처):

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## 시계 반대 방향 / 시작 각도

`clockwise`는 기본적으로 시계 방향; `start-angle`은 12시 방향을 0도로 하고
시계 방향을 양수로 합니다:

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## 문구 없음

`show-text=false`이면 `--no-text` 수식어를 추가합니다(WXSS가 문구 덮개 숨김):

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## 테두리 끝점 모양

`linecap`은 `butt` / `round` / `square` 중 선택, 기본 `round`:

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 진행률 백분율 0-100(제어형, [0, 100]으로 클램프) | `number \| null` | `0` |
| size | 원 크기 px(지름, canvas 너비/높이) | `number \| null` | `120` |
| stroke-width | 테두리 두께 px | `number \| null` | `6` |
| color | 진행률 색상: 단색 또는 그라데이션 색상 배열(양끝이 그라데이션 끝점; 미전달 시 폴백 기본 색상) | `string \| string[]` | `''` |
| track-color | 트랙 색상(미전달 시 폴백 트랙 색상) | `string` | `''` |
| clockwise | 시계 방향 | `boolean` | `true` |
| start-angle | 시작 각도(도, 0 = 12시 방향, 시계 방향 양수) | `number \| null` | `0` |
| show-text | 기본 백분율 문구 표시 | `boolean` | `true` |
| format | 문구 포매터(**미니 프로그램은 함수 속성을 지원하지 않아 이 플랫폼에서 구현하지 않음**, 계약 정렬 자리 표시) | `null` | `null` |
| linecap | 테두리 끝점 모양(butt / round / square) | `string` | `'round'` |
| label | 접근성 이름(미전달 시 백분율 문구로 폴백) | `string` | `''` |

## 접근성

루트 노드 `aria-role="progressbar"` + `aria-valuenow` / `aria-valuemin=0` /
`aria-valuemax=100` 값 범위 의미; `label`이 접근성 이름을 제공하며(예: '업로드 진행률'),
미전달 시 백분율 문구로 폴백합니다. 컴포넌트는 이벤트를 생성하지 않습니다.

# Countdown 카운트다운

실시간 카운트다운: 벽시계 차이값 구동(백그라운드 전환 시에도 드리프트 없음), 제어형 직접
표시와 비제어형 자체 구동 두 가지 모드를 지원하며, 포맷 토큰은 `DD / HH / mm / ss / S`입니다.
순수 로직은 `@lh-ui/share/lib/core/countdown/logic`를 소비합니다.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 제어형 직접 표시

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // 0 도달 콜백
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 남은 밀리초(제어형 직접 표시: 컴포넌트가 자체 구동하지 않음) | `number` | — |
| time | 비제어형 총 시간 ms(마운트 후 auto-start로 자체 구동) | `number` | — |
| format | 포맷 문자열(토큰 `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | 비제어형 모드에서 마운트 후 자동 시작 | `boolean` | `true` |
| millisecond | 매 프레임 새로고침(밀리초 자릿수 표시 시 활성화 권장) | `boolean` | `false` |
| disabled | 비활성화(회색 표시 후 카운트다운 일시정지) | `boolean` | `false` |
| aria-label | 접근성 이름(미전달 시 포맷 문구 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 남은 밀리초 변경(비제어형 매 스텝 콜백) | `{ value }` |
| finish | 카운트다운 0 도달 | — |

## 접근성

- 루트 요소 `aria-role="timer"`, 접근성 이름은 `aria-label` 또는 포맷 문구에서 가져옴

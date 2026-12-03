# Calendar 캘린더

순수 view 7열 그리드(42칸을 주 단위로 배치, share `generateCalendarDays`
원본), 월 이동은 `shiftCalendarMonth`. 단일 선택 / range(두 번 탭으로 시작과
끝 지정) / multiple 세 가지 선택 모드; input 모드는 트리거 박스 + 인라인
패널 접기입니다.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">2026년 11월</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">일</span>
            <span class="lh-calendar__weekday">월</span>
            <span class="lh-calendar__weekday">화</span>
            <span class="lh-calendar__weekday">수</span>
            <span class="lh-calendar__weekday">목</span>
            <span class="lh-calendar__weekday">금</span>
            <span class="lh-calendar__weekday">토</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 선택(단일 선택은 Date / range와 multiple은 Date[]. wxml 바인딩은 Date를 직렬화하므로 컴포넌트 내장 호환 파싱: `Date` / 숫자 타임스탬프 / `yyyy-MM-dd`[`HH:mm`] 문자열, 플랫폼 내 강등 참조; properties 선언은 `type: null` 임의 유형) | Date \| number \| string \| Date[] | `null` |
| selection | 선택 모드 `single` / `range` / `multiple` | string | `single` |
| range | 선택 가능 날짜 범위 제약(범위 밖 날짜는 비활성화) | array | `null` |
| mode | 표시 형태 `panel` 상주 / `input` 탭하여 펼치기 | string | `panel` |
| panels | 동시에 표시하는 월 패널 수 | number | `1` |
| placeholder | input 모드의 자리 표시 텍스트 | string | `''` |
| close-on-select | input 모드에서 선택 후 패널을 자동으로 접을지 여부 | boolean | `true` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 선택 변화 | `{ value }` |
| change | 선택 변화 | `{ value }` |

## 플랫폼 내 강등

- `header` / `cell` 이름 있는 슬롯 미지원(MP에는 스코프드 슬롯 없음)
- 키보드 탐색 미지원(MP에 키 이벤트 없음); 표시 문구는 중국어로 고정
- `model-value` 호환 기준: wxml 데이터 바인딩은 `Date`를 직렬화하므로
  (타임스탬프 / `yyyy-MM-dd` 문자열), 컴포넌트가 내장 호환 파싱
  (`Date` / 숫자 타임스탬프 / `yyyy-MM-dd`[`HH:mm`] 문자열)을 제공하며,
  인식할 수 없는 값은 '오늘' 기준점으로 폴백합니다(date-picker의 P-08 예약
  기준과 일치); 선택 표시와 되돌림 문구도 동일한 파싱을 따르며, 그 외
  직렬화 형태는 호출자가 먼저 위 세 가지 형태 중 하나로 변환해야 합니다

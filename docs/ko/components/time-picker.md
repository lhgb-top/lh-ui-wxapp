# TimePicker 시간 선택기

시간 선택: 시 / 분 / 초 세 열의 `scroll-view`(`format`에 `ss`가 있어야 초 열을
렌더링), `scroll-into-view` 앵커로 현재 선택 항목에 위치시킵니다;
`lh-root-portal`이 지탱 + 2프레임 측정 + 페이지 내 투명 마스크. 열 생성 /
포맷 / 유효성 검증은 share core 순수 함수를 거칩니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">시</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">분</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">초</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">확인</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

2단계 제출: 열 안에서 선택하면 바로 확정(패널은 닫히지 않음)되고,
"확인"을 눌러 제출합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값(Date; null은 미선택) | Date \| null | `null` |
| size | 크기 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 지우기 가능 | boolean | `true` |
| placeholder | 플레이스홀더(미전달 시 format에 따라 생성) | string | `''` |
| format | 시간 포맷(ss 포함 시 초 열 표시) | string | `HH:mm:ss` |
| readonly | 읽기 전용 | boolean | `false` |
| start | 시작 시(0~23과 교집합) | number | `0` |
| end | 종료 시 | number | `24` |
| step-hour | 시 열 스텝 | number | `1` |
| step-minute | 분 열 스텝 | number | `1` |
| step-second | 초 열 스텝 | number | `1` |

## 플랫폼 내 강등

- `arrowControl` 화살표 스텝과 키보드 탐색은 도입하지 않음(MP에 키보드
  이벤트 없음; 스크롤은 scroll-view의 네이티브 스크롤에 맡김)
- `disabledHours` / `disabledMinutes` / `disabledSeconds`는 함수 props라서
  properties로 전달할 수 없어 도입하지 않음(`start` / `end` 시 범위는
  여전히 적용)
- 하단 바 문구는 share locales(`timepicker.now` / `timepicker.confirm`)를
  사용하며 `<lh-config-provider locale="en-US">` 또는 `setLhConfig({ locale })`로
  전환, 언어 미적중 시 중국어로 폴백

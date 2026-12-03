# DatePicker 날짜 선택기

날짜 선택: 패널은 view로 직접 그린 세 가지 뷰(날짜 7열 그리드 ⇄ 월 12칸 ⇄ 연도
12칸, 제목 탭으로 단계적으로 이동)이며, `lh-root-portal`이 지탱 + 2프레임 측정 +
페이지 내 투명 마스크를 사용합니다. 달력 생성 / 포맷은 share core 순수 함수를
거칩니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">至</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">종료일</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026년 11월</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">일</span>
        <span class="lh-date-picker-panel__weekday">월</span>
        <span class="lh-date-picker-panel__weekday">화</span>
        <span class="lh-date-picker-panel__weekday">수</span>
        <span class="lh-date-picker-panel__weekday">목</span>
        <span class="lh-date-picker-panel__weekday">금</span>
        <span class="lh-date-picker-panel__weekday">토</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">오늘</span>
        <span class="lh-date-picker-panel__btn">확인</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

2단계 제출: 패널 내 탭 선택은 임시 보관 상태로 들어가고「확인」을 탭해야 제출합니다
(plus / uniapp과 일치); 월 / 연도 모드는 탭 즉시 선택되고 닫힙니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값(Date / 범위 이원조 / null) | Date \| Date[] \| null | `null` |
| mode | 모드 `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | 크기 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 비울 수 있음 | boolean | `true` |
| placeholder | 자리 표시자(미전달 시 format으로 생성) | string | `''` |
| format | 표시 형식(`yyyy` / `MM` / `dd` 고정 폭 token) | string | `yyyy-MM-dd` |
| readonly | 읽기 전용 | boolean | `false` |
| range-separator | 범위 구분자 | string | `至` |

## 플랫폼 내 강등

- `datetime` / `range`는 가족 대장 P-08에 따라 타입만 예약합니다(외부에서 범위 값을
  전달하더라도 덮어쓰지 않음이 확인됨); `cellClassName` / `disabledDate` / `minDate` / `maxDate`는
  함수 / Date형 props라서 properties로 전달할 수 없어 도입하지 않음
- 키보드 탐색은 도입하지 않음(MP에 키보드 이벤트 없음); 하단 바 문구는 share locales
  (`datepicker.today` / `datepicker.confirm`)를 사용하며
  `<lh-config-provider locale="en-US">` 또는 `setLhConfig({ locale })`로
  전환, 언어 미적중 시 중국어로 폴백

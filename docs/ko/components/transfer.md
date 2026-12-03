# Transfer 트랜스퍼

두 열의 패널(왼쪽 소스 / 오른쪽 대상)에 각각 전체 선택 헤더 + 검색 +
`scroll-view` 목록이 있고, 가운데 양방향 이동 버튼이 있습니다. 분할 / 체크 /
전체 선택 / 이동 / 필터링은 모두 share core 순수 함수를 거치며, 체크박스는
본 저장소의 `lh-checkbox`를 내장합니다.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>소스 목록</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">옵션 1</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">옵션 2(비활성화)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">옵션 3</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>대상 목록</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">옵션 4</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: '후보 항목 1' }, { key: '2', label: '후보 항목 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value`는 왼쪽(소스) 키 목록이며, 이동 후 `update:model-value` /
`change`로 전달됩니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 전체 데이터(`{key, label, disabled?}`) | array | `[]` |
| model-value | 왼쪽(소스) 키 목록(제어형) | array | `[]` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 소스 키 목록 변화 | `{ value }` |
| change | 이동 완료 | `{ value, direction }` |

## 플랫폼 내 강등

- 키보드 탐색은 도입하지 않음
- 패널 제목은 share locales(`transfer.sourceTitle` / `transfer.targetTitle`)를
  사용하며 `<lh-config-provider locale="en-US">` 또는 `setLhConfig({ locale })`로
  전환, 언어 미적중 시 중국어로 폴백; 플레이스홀더 / 빈 상태 문구는
  중국어로 고정
- 전체 선택 체크박스의 중간 상태: `lh-checkbox`의 `indeterminate` 속성이
  처리(some 상태일 때 `--indeterminate` 중간 상태 스타일 렌더링)

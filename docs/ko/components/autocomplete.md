# Autocomplete 자동 완성

입력 즉시 필터링하는 추천 입력 상자: 필터링은 share core 순수 함수(`filterSuggestions`
원본)를 따르고; 추천 패널은 `lh-root-portal`이 담당 + 2프레임 측정 + 페이지 내 투명
오버레이.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="수묵" placeholder="키워드 입력">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">수묵 스타일</div>
    <div class="lh-autocomplete__option">수묵 단청</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="키워드 입력"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '수묵 스타일', value: 'ink' },
      { label: '청록 산수', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('선택된 제출값:', event.detail?.value)
  },
})
```

share 계약: `label`은 표시와 입력 되돌림 문구이고, `value`는 제출값입니다 —
선택 후 입력 상자에는 label을 되돌리고, `model-value` / `change`는 value를
제출하며, `select`는 두 값을 모두 전달합니다.

## 필터링 기준

`case-sensitive`가 꺼져 있으면 대소문자를 구분하지 않습니다; `trim`이 켜져 있으면
필터링 전에 검색어 앞뒤의 공백을 제거합니다(share `filterSuggestions` 원본).
빈 검색어는 모든 옵션을 반환합니다.

## 포커스 시 펼치기

`open-on-focus`가 켜져 있으면(기본값) 포커스 즉시 추천 패널을 펼치고;
끄면 입력할 때만 펼칩니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 값(입력 상태 즉 검색어; 선택 후에는 옵션의 value) | string | `''` |
| options | 옵션(label은 표시와 되돌림, value는 제출; disabled 가능) | array | `[]` |
| case-sensitive | 필터링 대소문자 구분 | boolean | `false` |
| trim | 필터링 전 검색어 trim | boolean | `true` |
| placeholder | 자리 표시자 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| open-on-focus | 포커스 즉시 추천 패널 펼치기 | boolean | `true` |
| placement | 팝업 방향 | string | `bottom` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 값 변화(입력 즉시 발생; 선택 시 value 제출) | `{ value }` |
| change | 값 변화 | `{ value }` |
| select | 추천 항목 선택 | `{ value, option }` |
| visible-change | 패널 표시/숨김 | `{ visible }` |

## 플랫폼 내 강등

- 키보드 탐색(상하 강조 / Esc / Enter 선택) 미지원: MP input에는 키 이벤트가 없어
  옵션 탭 즉시 선택
- highlight 제스처 추적 미지원; aria 속성 미지원(MP 접근성 속성 채널 없음)
- `fetch-suggestions` 함수형 prop 미지원: 필터링은 일괄적으로 options 정적 목록 +
  share `filterSuggestions` 사용
- 페이지 내 투명 오버레이 `__mask`와 추천 목록 스크롤 컨테이너 `__options`는
  빌드 시 패치(uniapp에서는 SFC 인라인 스타일로 작성, AGENTS.md 빨간줄 2 등록 참조)

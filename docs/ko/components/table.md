# Table 테이블

MP 형태(uniapp의 MP 브랜치에 정렬): 외곽 `scroll-view`(scroll-x)가 테이블 전체를
가로 스크롤 → 내부 고정 폭 view → 헤더 + 본문 `scroll-view`(scroll-y). 다단
헤더와 가상 스크롤은 모두 share core 순수 함수를 거칩니다.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">이름</span>
        <span class="lh-table__cell" style="flex: 1;">도시</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">나이</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">장삼</span>
        <span class="lh-table__cell" style="flex: 1;">베이징</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">이사</span>
        <span class="lh-table__cell" style="flex: 1;">상하이</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">왕오</span>
        <span class="lh-table__cell" style="flex: 1;">선전</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '이름', width: 120 },
      {
        prop: 'info',
        label: '정보 그룹',
        children: [
          { prop: 'age', label: '나이', width: 100, sortable: true },
          { prop: 'city', label: '도시', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: '장삼', age: 30, city: '베이징' }],
  },
})
```

`columns.children`을 구성하면 다단 헤더를 얻을 수 있습니다(무한 중첩, 헤더는
계층별로 행을 나누어 grid 배치); `sortable` 열은 헤더 탭으로 정렬합니다
(없음 → 오름차순 → 내림차순 → 없음 순환); `filters` 열은 필터 트리거를
표시합니다(초안 → 확정 2단계 제출).

## 가상 스크롤

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

`height`를 설정하면 가상 스크롤이 활성화됩니다(본문 phantom이 총높이를 지탱 +
window translateY, 고정 행 높이 `row-height`, share `computeRange`로 보이는 구간
계산), 수백에서 수천 행에 적합합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 행 데이터 | array | `[]` |
| columns | 열 구성(`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | 본문 높이(설정 시 가상 스크롤 활성화; 숫자는 px, 문자열은 CSS 길이. properties는 `type: null` 임의 타입으로 선언되어 숫자/문자열 모두 전달 가능) | number \| string | `null` |
| max-height | 비가상 모드의 최대 높이(동일한 방침) | number \| string | `null` |
| row-height | 가상 스크롤 행 높이 | number | `48` |
| stripe | 얼룩무늬(템플릿이 인덱스에 따라 `--even` 클래스 추가) | boolean | `false` |
| border | 셀 테두리 | boolean | `false` |
| size | 크기 `small` / `default` / `large` | string | `default` |
| row-key | 행 키 필드 이름 | string | `id` |
| default-sort-prop | 기본 정렬 열 | string | `''` |
| default-sort-order | 기본 정렬 방향 | string | — |
| default-filtered-values | 기본 필터 상태(키는 열 prop) | object | `{}` |
| filtered-values | 제어형 필터 상태(null이 아니면 제어형 적용) | object | `null` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| sort-change | 정렬 변화 | `{ prop, order }` |
| filter-change | 필터 변화 | `{ prop, values }` |
| update:filtered-values | 필터 상태 변화 | `{ value }` |
| row-click | 행 탭 | `{ row }` |

## 플랫폼 내 강등

- 고정 열 sticky는 제거(`fixed` 수식 클래스는 여전히 출력되지만 인라인 오프셋은
  이 플랫폼에서 신뢰할 수 없어 uniapp MP 브랜치와 동일한 방침); 열 너비 끌기
  (resizable)와 키보드 스텝은 도입하지 않음
- `sorter` / `formatter` / `filterMethod`는 함수라서 properties로 전달할 수 없어
  도입하지 않음(정렬은 share 기본 비교를 사용하고 필터는 prop 완전 일치로 폴백)
- 제어형 `filtered-values`에 null이 아닌 객체를 전달하면 제어형이 적용됩니다
  (필터는 `update:filtered-values`만 발생시키고, 되돌려 쓴 후 뷰는 observer가
  구동). 그렇지 않으면 `default-filtered-values`로 내부 상태를 초기화합니다;
  `slot` 커스텀 셀은 도입하지 않음(셀 문구는 `getCellValue`를 사용); 가로
  스크롤은 모든 리프 열이 px로 환산 가능해야 합니다(너비 없음 / 백분율 열이
  있으면 내부가 고정 폭이 아니어서 가로 스크롤이 동작하지 않을 수 있음,
  플랫폼 제약으로 등록됨)
- 문구는 share locales(`table.empty` / `table.filterReset` /
  `table.filterConfirm`)를 사용하며 `<lh-config-provider locale="en-US">` 또는
  `setLhConfig({ locale })`로 전환, 언어 미적중 시 중국어로 폴백
- 필터 패널 위치는 열릴 때 한 번만 측정하고 페이지 스크롤 / 크기 변화에 따라
  재배치하지 않습니다(이 플랫폼에 통합된 스크롤 크기 감시 채널이 없어 dropdown과
  동일한 방침); 패널 측정 실패 시 자동으로 닫고 경고하여 "마스크는 있는데
  패널은 보이지 않는" 불일치 상태를 피합니다

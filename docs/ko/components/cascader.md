# Cascader 계단식 선택기

계단식 선택: 각 열이 하나의 `scroll-view`(MP view에는 신뢰할 수 있는 오버플로
스크롤 없음), 펼친 경로는 내부 `expandedValues`가 구동; `filterable`일 때
팝업 내부는 검색 결과 목록입니다. 경로 문구 / 검색 / 경로 복원은 모두 share
core 순수 함수를 따릅니다.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">중국 / 광둥 / 선전</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">중국 / 광둥</span>
      <span class="lh-cascader__tag">중국 / 저장</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: '절강성',
        children: [{ value: 'hangzhou', label: '항저우', children: [{ value: 'xihu', label: '시후' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값(emit-path일 때 경로 배열) | array | `[]` |
| options | 계단식 데이터 | array | `[]` |
| size | 크기 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 비우기 가능 | boolean | `true` |
| placeholder | 자리 표시자 | string | `''` |
| readonly | 읽기 전용 | boolean | `false` |
| show-all-levels | 전체 경로 표시 | boolean | `true` |
| check-strictly | 임의 등급 선택(말단 강제 아님) | boolean | `false` |
| emit-path | 전체 경로 반환(false면 말단만 반환) | boolean | `true` |
| separator | 경로 구분 기호 | string | `/` |
| multiple | 다중 선택(패널 말단 항목 탭으로 체크 토글, 패널 닫지 않음; 값은 말단 배열로 발생; 트리거는 tags로 표시) | boolean | `false` |
| cascading | 호버 펼치기(이 플랫폼에서는 탭 펼치기로 강등) | boolean | `true` |
| collapse-tags | 여분 태그 접기(이 플랫폼에서는 전량 표시로 단순화) | boolean | `false` |
| filterable | 필터링 가능 | boolean | `false` |
| item-config | 커스텀 필드 매핑 | object | — |
| placement | 팝업 방향 | string | `bottom` |

## 플랫폼 내 강등

- `cascading` 호버 펼치기는 H5 전용, 이 플랫폼에서는 일괄적으로 탭 펼치기
- 다중 선택 조작은 uniapp과 동일한 구조: 패널 말단 항목 탭으로 체크
  토글(패널 닫지 않음), 트리거 tags 표시(태그 ✕ 제거), `collapse-tags`
  켜짐 시 1개 + `+N` 카운트로 접기; 패널 항목 체크 상태는 `--active` 수정자
  클래스로 표현(uniapp은 checkbox, 이 플랫폼은 스타일 클래스로 표현)

# CheckboxGroup 체크박스 그룹

체크박스 그룹화 컨테이너: 그룹 내에서 선택 값 컬렉션을 유지 관리하며(제어형 `model-value`), 하위 항목 탭은 위챗 네이티브 relations로 그룹에 토글을 보고하고, 그룹이 다시 선택 상태 / 그룹 수준 비활성화 / 그룹 수준 크기를 일괄적으로 내려보냅니다. page 계층에서 더 이상 values 배열을 수동으로 유지 관리할 필요가 없습니다. 그룹 라벨을 작성하지 않을 때 `lh-checkbox`의 '단일 항목 제어' 사용법은 완전히 그대로 유지됩니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">水墨(그룹 내 선택)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">단청</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">그룹 수준 비활성화 항목</span>
    </label>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<view class="demo-note">현재 값: {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="水墨" value="ink"></lh-checkbox>
  <lh-checkbox label="단청" value="danqing"></lh-checkbox>
  <lh-checkbox label="사의(비활성화)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

외부에서 전체 할당(전체 선택 / 반전 선택 / 폼 리필)은 `values`를 직접 변경하며, 그룹이 하위 항목에 동기화하여 내려보냅니다:

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 선택 값 컬렉션(제어형) | `unknown[]` | `[]` |
| disabled | 그룹 수준 비활성화(하위 항목에 누적되며, 하위 항목 자체 disabled는 여전히 독립적으로 적용) | `boolean` | `false` |
| size | 그룹 수준 크기(`small` / `medium` / `large`) | `string` | `'medium'` |
| name | 네이티브 폼 이름(계약 자리 표시) | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 하위 항목 탭으로 컬렉션이 변경됨 | `{ values }` |

## 접근성

- 그룹 셸 `aria-role="group"`; 하위 항목 체크 표시는 `.lh-checkbox__box::after` 가상 요소로 그려집니다

## relations 프로토콜(플랫폼 내 구현 등록)

- 그룹은 `../lh-checkbox/lh-checkbox`의 descendant 관계를 선언; 하위 항목은 ancestor를 선언
- 하위 항목 attached 시 그룹을 역조회하여 초기 상태를 가져옴; 그룹 linked 시 하위 항목에 내려보냄(이중 폴백, 멱등)
- 선택 컬렉션 계산의 진짜 원본은 share core에 있습니다(`toggleCheckboxValue` 불변 업데이트)

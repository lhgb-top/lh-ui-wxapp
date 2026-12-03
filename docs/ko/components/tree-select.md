# TreeSelect 트리 선택기

select 트리거 + 내장 `lh-tree` 패널(`lh-root-portal`이 지탱 + 2프레임 측정 +
페이지 내 투명 마스크). share core에는 tree-select 모듈이 없고 이 컴포넌트는
등록된 접착 조합입니다: 트리의 모든 순수 로직은 lh-tree가 core/tree 순수 함수를
소비하며, 이 컴포넌트는 복사본 없음(uniapp 플랫폼과 동일하게 plus 형태에 정렬).

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">디렉터리 1 / 하위 디렉터리 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: '레벨 1 노드 1', children: [{ key: '1-1', label: '레벨 2 노드 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

단일 선택에서는 노드를 탭하면 선택 후 닫힙니다; 다중 선택(`multiple`)에서는
체크박스가 표시되고 값은 체크된 키 배열(부모-자식 연동)입니다. 트리거
표시는 선택된 키의 label을 ", "로 이어 붙입니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 트리 데이터 | array | `[]` |
| model-value | 현재 값(단일 선택 string / 다중 선택 string[]) | string \| string[] | `null` |
| multiple | 다중 선택 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| placeholder | 플레이스홀더 텍스트 | string | `''` |

## 플랫폼 내 강등

- 패널은 `wx:if`로 제어: 열릴 때마다 내장 트리가 다시 마운트되고, 현재 값을
  `default-*-keys` 초깃값으로 사용(이 플랫폼에서 트리는 비제어 상태);
  플레이스홀더 문구는 기본적으로 중국어로 고정

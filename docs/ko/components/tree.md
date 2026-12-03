# Tree 트리

평탄화 렌더링: `flattenTree`가 전개 키를 펼쳐 보이는 목록으로 만들고, 들여쓰기는
인라인 padding으로 처리(`level × 18 + 8`). 체크 연동(부모-자식 연동 /
check-strictly)은 share core 순수 함수를 거칩니다. 가상화 모드는
`scroll-view`가 지탱 + 고정 행 높이 34px로 보이는 구간을 계산합니다.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">디렉터리 1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">하위 디렉터리 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">하위 디렉터리 1-2(체크됨)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">디렉터리 2(비활성화)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: '레벨 1 노드 1', children: [{ key: '1-1', label: '레벨 2 노드 1-1' }] },
      { key: '2', label: '레벨 1 노드 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 트리 데이터(`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | 체크박스 표시 | boolean | `false` |
| multiple | 다중 선택(노드 탭 시 선택을 교체하지 않고 토글) | boolean | `false` |
| expand-on-click-node | 리프가 아닌 노드 탭 시 펼치기/접기 | boolean | `false` |
| default-expanded-keys | 기본 펼침 키 | array | `[]` |
| default-selected-keys | 기본 선택 키 | array | `[]` |
| default-checked-keys | 기본 체크 키 | array | `[]` |
| expanded-keys | 제어형 펼침 키(null이 아니면 제어형 적용) | array | `null` |
| selected-keys | 제어형 선택 키(null이 아니면 제어형 적용) | array | `null` |
| checked-keys | 제어형 체크 키(null이 아니면 제어형 적용) | array | `null` |
| check-strictly | 부모-자식 체크 비연동 | boolean | `false` |
| disabled | 전체 비활성화 | boolean | `false` |
| virtual | 대량 데이터 가상화 | boolean | `false` |
| virtual-height | 가상화 scroll-view 높이(px) | number | `300` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 선택 변화 | `{ key, selectedKeys }` |
| check | 체크 변화 | `{ key, checkedKeys }` |
| expand | 펼침 변화 | `{ key, expanded, expandedKeys }` |
| node-click | 노드 탭 | `{ key }` |

## 플랫폼 내 강등

- `lazy` 지연 로딩과 `load` 콜백은 도입하지 않음(함수는 properties로 전달할
  수 없음)
- 제어형 모드: `expanded-keys` / `selected-keys` / `checked-keys`에 null이 아닌
  배열을 전달하면 제어형이 적용됩니다(전환은 `update:expanded-keys` 등의
  이벤트만 발생시키고, 되돌려 쓴 후 뷰는 observer가 구동). 미전달(null)이면
  `default-*-keys`로 내부 상태를 초기화(비제어 방침); `node` 이름 슬롯은
  도입하지 않음(라벨을 직접 그림); 키보드 탐색은 도입하지 않음

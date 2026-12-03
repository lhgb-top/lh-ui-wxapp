# Tabs 탭

서로 관련은 있지만 다른 큰 범주에 속하는 콘텐츠 영역을 구분합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>사용자</text></div>
      <div class="lh-tabs__tab"><text>역할</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">사용자 관리 콘텐츠</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="사용자">사용자 관리 콘텐츠</lh-tab-pane>
  <lh-tab-pane name="b" label="역할">역할 설정 콘텐츠</lh-tab-pane>
  <lh-tab-pane name="c" label="권한" disabled>권한 콘텐츠</lh-tab-pane>
</lh-tabs>
```

탭 헤더는 `scroll-view`(scroll-x)가 넘침을 방지하고, 패널은 항상 렌더링하며
`hidden`으로 표시를 전환합니다. 탭 레코드는 `lh-tab-pane`이 relations에 의해
등록·수집됩니다(label 변화는 컨테이너에게 재수집을 알림).

## 카드형과 닫기 가능

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

`tab-remove`가 발생하면 사용 측이 해당 `lh-tab-pane` 노드를 제거합니다.

## Tabs.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 활성 탭 이름(제어형, `bind:update:model-value`로 전달됨) | string | — |
| type | 스타일(`line` / `card`) | string | `line` |
| closable | 탭 닫기 가능 | boolean | `false` |
| addable | 추가 가능 | boolean | `false` |
| tab-position | 탭 헤더 위치(`top` / `bottom`) | string | `top` |

## Tab-pane.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| name | 탭 이름(고유 식별자) | string | — |
| label | 탭 헤더 문구 | string | — |
| disabled | 비활성화(헤더를 탭할 수 없음) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 활성 탭 변화 | `{ value }` |
| tab-change | 활성 탭 변화 | `{ name }` |
| tab-remove | 닫기 버튼 탭 | `{ name }` |
| tab-add | 추가 버튼 탭 | — |

::: tip 플랫폼 내 차이
키보드 탐색(roving tabindex)은 도입하지 않음; plus의 `lazy` / `before-leave` /
`editable` / `border-card`는 제공하지 않음(uniapp 이식 결정과 일치).
:::

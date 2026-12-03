# Menu 내비게이션 메뉴

페이지와 기능에 내비게이션을 제공하는 메뉴 목록입니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">워크스페이스</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>컴포넌트 라이브러리</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">내비게이션 모음</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법(세로 인라인)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">워크스페이스</lh-menu-item>
  <lh-sub-menu index="1" title="컴포넌트 라이브러리">
    <lh-menu-item index="1-2">기본 컴포넌트</lh-menu-item>
    <lh-menu-item index="1-3">데이터 표시</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">내비게이션 모음</lh-menu-item>
</lh-menu>
```

## 가로(플라이아웃 패널)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">홈</lh-menu-item>
  <lh-sub-menu index="components" title="컴포넌트">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

가로 / 접힘 상태의 서브메뉴는 `lh-root-portal`이 플라이아웃 패널을
담당합니다(2프레임 비동기 측정으로 share computePosition에 정렬),
페이지 내 투명 마스크가 바깥쪽 탭 닫기를 처리합니다.

## Menu.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 활성 항목 index(제어형, `bind:update:model-value`로 되돌려 전달) | string | — |
| mode | 모드(`horizontal` / `vertical`) | string | `vertical` |
| collapse | 접기(서브메뉴가 플라이아웃 패널로 전환) | boolean | `false` |
| default-openeds | 기본으로 열려 있는 서브메뉴 index 목록 | string[] | `[]` |
| openeds | 제어형 열린 목록(비어 있지 않을 때 활성화) | string[] | `[]` |
| unique-opened | 서브메뉴를 하나만 열어 둘지 여부 | boolean | `false` |

## Menu-item / Sub-menu.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index | 고유 식별자(필수) | string | — |
| title | 제목(sub-menu) | string | — |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 활성 항목 변화 | `{ value }` |
| select | 선택 항목 | `{ index, indexPath }` |
| update:openeds | 열린 목록 변화(제어 모드) | `{ value }` |
| open / close | 서브메뉴 펼침 / 접기 | `{ index, indexPath }` |

::: tip 플랫폼 내 보류
중첩 sub-menu(sub-menu 안에 sub-menu를 다시 넣는 것)는 아직 지원하지
않습니다: 미니 프로그램 relations는 같은 대상에 parent와 child 양쪽을
동시에 선언할 수 없기 때문입니다. hover 펼침은 H5 전용이며, 이 엔드에서는
항상 탭으로 전환합니다.
:::

# Dropdown 드롭다운

동작이나 메뉴를 드롭다운 메뉴로 접습니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">드롭다운 메뉴 ▾</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">드롭다운 메뉴 ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">조작 1</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>조작 2</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>조작 3</lh-dropdown-item>
  </view>
</lh-dropdown>
```

기본 슬롯은 트리거를 지탱; 메뉴 항목은 `menu` 이름 슬롯에 넣습니다. 메뉴는
`lh-root-portal`이 지탱(2프레임 비동기 측정으로 share computePosition과 정렬)하며,
페이지 내 투명 마스크가 바깥 탭 닫기를 처리합니다.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## 트리거 방식

```xml
<!-- hover / focus는 이 플랫폼에서 탭 전환으로 강등 -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu는 longpress가 지탱 -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| trigger | 트리거 방식(`click` / `hover` / `contextmenu`) | string | `click` |
| placement | 팝업 방위(share 12방위) | string | `bottom-start` |
| visible | 표시 여부(제어형, `bind:update:visible`로 되돌림) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| hide-on-click | 메뉴 항목 탭 후 자동 닫기 | boolean | `true` |
| popper-class | 오버레이 추가 클래스명 | string | — |
| max-height | 메뉴 최대 높이 | string / number | — |

## Dropdown-item.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| command | 명령 값(탭 시 상위로 전달) | string / number | — |
| disabled | 비활성화 | boolean | `false` |
| divided | 구분선 표시 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:visible | 표시/숨김 변경 | `{ value }` |
| command | 메뉴 항목 탭 | `{ command }` |
| visible-change | 표시/숨김 변경 | `{ visible }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |
| menu | 메뉴 콘텐츠(lh-dropdown-item) |

::: tip 플랫폼 내 강등
트리거가 뷰포트를 벗어나 스크롤되어도 자동으로 접히지 않고(통합 스크롤/크기 변화 감시 채널이 없음), 진출 전환은 바인딩하지 않습니다.
:::

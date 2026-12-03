# Popover 팝오버

요소를 탭 / hover하면 팝오버를 띄워, 비교적 풍부한 콘텐츠를 담습니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">제목</div>
      <div class="lh-popover__content">팝오버 콘텐츠 조각입니다.</div>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-popover title="제목" placement="top">
  <lh-button size="small">탭하여 팝업</lh-button>
  <view slot="content">팝오버 콘텐츠 조각입니다.</view>
</lh-popover>
```

트리거는 기본 슬롯에; 팝오버 콘텐츠는 `content` 지명 슬롯에 넣습니다.
오버레이는 root-portal + 2프레임 비동기 측정으로 동작합니다(방위 전환 +
화살표가 트리거 중앙을 가리킴).

## 방위 / 너비 / 화살표

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| placement | 팝업 방위(share 12방위) | string | `top` |
| trigger | 트리거 방식(hover / focus는 엔드에서 탭으로 강등) | string | `click` |
| width | 오버레이 너비 | string / number | — |
| title | 제목 | string | — |
| visible | 표시 여부(제어형) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| arrow | 화살표 표시 | boolean | `true` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |
| content | 팝오버 콘텐츠 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:visible | 표시 / 숨김 변화 | `{ value }` |
| show / hide | 표시 / 숨김 | — |

# Anchor 앵커

페이지 내의 지정 위치로 이동합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">섹션 1</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">섹션 2</div></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">섹션 1 콘텐츠</view>
<view id="section-2">섹션 2 콘텐츠</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '섹션 1' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

앵커 탭: `target`을 전달한 경우 `update:scrollIntoView` 이벤트를 발생시켜
사용자가 scroll-view의 `scroll-into-view`에 바인딩합니다; 전달하지 않은 경우
`wx.pageScrollTo({ selector })`로 폴백합니다. 앵커 노드는 사용자 페이지 내에
있으며, 측정은 페이지 단위 SelectorQuery로 수행합니다.

## 중첩

`items`는 `children` 중첩을 지원합니다(계층별 자동 들여쓰기):

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 앵커 목록(`id` / `title` / `children`) | array | `[]` |
| target | 앵커 대상 scroll-view 표시(전달 시 이벤트 계약 사용) | string | — |
| scroll-top | 스크롤 높이 주입 | number | `0` |
| offset | 상단 오프셋 | number | `0` |
| direction | 정렬 방향 | string | `vertical` |
| smooth | 부드러운 스크롤(페이지 단위 폴백용) | boolean | `true` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 활성 앵커 변화 | `{ id }` |
| click | 앵커 링크 탭 | `{ id }` |
| update:scrollIntoView | 스크롤 위치 지정 계약(scroll-into-view에 바인딩) | `{ id }` |

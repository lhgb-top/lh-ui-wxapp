# BackTop 맨 위로

원터치로 페이지 상단으로 돌아갑니다.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

상단 이동 탭: `target`을 전달한 경우 `update:scrollTop(0)`을 발생시켜 사용자가
scroll-view의 `scroll-top`에 바인딩합니다; 전달하지 않은 경우 `wx.pageScrollTo`로
폴백합니다. 표시/숨김 트랜지션은 단계 클래스 + setTimeout을 사용합니다
(신뢰할 수 있는 transitionend가 없음).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| target | 앵커 대상 scroll-view 표시(전달 시 이벤트 계약 사용) | string | — |
| scroll-top | 스크롤 높이 주입(표시/숨김 구동) | number | `0` |
| visibility-height | 표시 임계값 | number | `200` |
| right | 우측 거리 px | number | `40` |
| bottom | 하단 거리 px | number | `40` |
| smooth | 부드러운 스크롤 | boolean | `true` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| click | 상단 이동 탭 | — |
| scrollend | 스크롤 정지 후 150ms 디바운스로 발생 | `{ scrollTop }` |
| update:scrollTop | 상단 이동 스크롤 계약(scroll-top에 바인딩) | `{ value }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 커스텀 콘텐츠(기본값: iconfont 위쪽 화살표) |

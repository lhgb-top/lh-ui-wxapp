# Dialog 대화상자

페이지 단위 마스크 모달입니다. 스크롤 관통은 `catchtouchmove`로 차단합니다
(미니 프로그램에는 DOM 해법이 없습니다).

> 미니 프로그램에는 ESC 키가 없어, `close-on-press-escape`는 선언만 유지(API 정렬)하며
> 이 플랫폼에서는 적용되지 않습니다.

<div class="sim-frame">
  <!-- overlay 클래스는 fixed 위치 지정이나, 시뮬레이터 내에서는 부분 absolute 위치 지정으로 강등됨 -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">알림</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">이 기록을 삭제하시겠습니까?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">취소</button>
        <button class="lh-button lh-button--primary lh-button--small">확인</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-button type="primary" bind:click="open">열기</lh-button>

<lh-dialog visible="{{visible}}" title="알림" bind:close="onClose">
  <view>콘텐츠 영역</view>
  <view slot="footer">
    <lh-button bind:click="onClose">취소</lh-button>
    <lh-button type="primary" bind:click="onConfirm">확인</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| visible | 표시 여부 | boolean | `false` |
| title | 제목 | string | — |
| width | 너비(숫자는 px로 보충) | number / string | — |
| top | 상단 오프셋 | string | — |
| lock-scroll | 스크롤 잠금(마스크 catchtouchmove) | boolean | `true` |
| close-on-click-modal | 마스크 탭 시 닫기 | boolean | `true` |
| close-on-press-escape | ESC 닫기(이 플랫폼에서는 무시) | boolean | `true` |
| position | 위치 | string | `center` |
| z-index | 층위(미전달 시 선언을 출력하지 않음) | number | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 콘텐츠 영역 |
| footer | 조작 영역(버튼 행) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| bind:open | 열기(visible이 false에서 true로 변할 때 발생) | — |
| bind:close | 닫기 | `{ reason }`(modalClick / close) |

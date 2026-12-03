# Drawer 서랍

화면 가장자리에서 미끄러져 나오는 오버레이로, 상세 조작을 지탱합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">마스크</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">오른쪽 패널</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-button bind:click="open">서랍 열기</lh-button>
<lh-drawer model-value="{{visible}}" title="제목" bind:update:model-value="onClose">
  <view>서랍 콘텐츠</view>
  <view slot="footer">하단 버튼</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value`는 제어형이며, 변경은 `update:model-value`로 되돌려집니다. 진출 전환은
단계 클래스 + setTimeout 상태 머신이 지탱합니다(300ms, share scss 시간과 정렬).

## 방향과 크기

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

방향 `right` / `left` / `top` / `bottom`; 크기는 좌우가 너비, 상하가 높이이며
숫자는 px로 변환됩니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 표시 여부(제어형) | boolean | `false` |
| title | 제목 | string | — |
| direction | 방향 | string | `right` |
| size | 패널 크기 | string / number | `30%` |
| mask-closable | 마스크 탭 시 닫기 | boolean | `true` |
| show-close | 닫기 버튼 표시 | boolean | `true` |
| lock-scroll | 스크롤 관통 잠금 | boolean | `true` |
| close-on-esc | ESC 닫기(이 플랫폼에는 ESC가 없어 선언만 유지하고 무시) | boolean | `true` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 서랍 본체 |
| footer | 하단 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 표시/숨김 변경 | `{ value }` |
| open | 열기(model-value false→true) | — |
| close | 닫기 | `{ reason }` |

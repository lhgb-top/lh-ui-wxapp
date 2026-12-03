# Space 간격

컴포넌트 사이에 일관된 간격을 유지하며, 프리셋 단계는 spacing 토큰에 매핑되고 픽셀값도
지원합니다.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">갑</button>
    <button class="lh-button lh-button--default lh-button--small">을</button>
    <button class="lh-button lh-button--default lh-button--small">병</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">수직 large</button>
    <button class="lh-button lh-button--default lh-button--small">수직 large</button>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-space size="small">
  <lh-button size="small">버튼 1</lh-button>
  <lh-button size="small">버튼 2</lh-button>
</lh-space>
```

## 수직과 사용자 정의 간격

```xml
<lh-space direction="vertical" size="large">
  <lh-button>첫 번째 항목</lh-button>
  <lh-button>두 번째 항목</lh-button>
</lh-space>

<!-- 픽셀 숫자 / [수평, 수직] 배열(WXML 리터럴 직접 전달, data 불필요) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| direction | 정렬 방향(horizontal / vertical) | string | `horizontal` |
| size | 간격: `small` / `medium` / `large` / 픽셀 숫자 / [수평, 수직] | string / number / number[] | `medium` |
| wrap | 줄 바꿈 여부(수평 방향만) | boolean | `true` |
| alignment | 정렬(start / center / end / baseline) | string | `start` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 간격 콘텐츠(자식 노드에 항목별로 간격 적용) |

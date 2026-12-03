# Steps 단계 표시

사용자가 흐름에 따라 작업을 완료하도록 안내하는 내비게이션 바입니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">정보 입력</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">정보 확인</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">결제 완료</view></div></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="정보 입력" description="폼 필수 항목"></lh-step>
  <lh-step title="정보 확인" description="주문 확인"></lh-step>
  <lh-step title="결제 완료" description="배송 대기"></lh-step>
</lh-steps>
```

가로 줄 바꿈 시 줄 끝 항목의 연결선은 `--line-last`로 제거합니다(자식 항목이 자체
측정하여 보고, 측정 실패 시 미부착으로 강등).

## 수직

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="프로젝트 생성" description="2026-11-03"></lh-step>
  <lh-step title="첫 버전 제공" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| current | 현재 단계 번호(0부터) | number | `0` |
| direction | 방향(`horizontal` / `vertical`) | string | `horizontal` |
| clickable | 단계 클릭으로 전환 가능 | boolean | `false` |
| status | 현재 단계의 상태 덮어쓰기(`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목 | string | — |
| description | 설명 문구 | string | — |
| icon | 사용자 정의 아이콘(텍스트 글리프, 기본 `✓` / `✕` / 번호) | string | — |

## Steps.events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:current | 클릭 전환 가능일 때 회신 | `{ value }` |
| change | 클릭 전환 가능일 때 트리거 | `{ current }` |

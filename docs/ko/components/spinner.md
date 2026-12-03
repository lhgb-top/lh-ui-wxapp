# Spinner 회전 그래픽

가벼운 회전 로딩 표시기: view + border 원(MP 엔드에는 SVG 없음).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-spinner></lh-spinner>
```

## 크기

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## 색상

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

`color`를 전달하지 않으면 텍스트 색상을 따릅니다(`currentColor` 상속), 텍스트와 섞어
배치할 수 있습니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| size | 크기(`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | 색상(빈 문자열이면 텍스트 색상 따름) | string | — |

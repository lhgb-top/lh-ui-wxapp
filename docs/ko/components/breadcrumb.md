# Breadcrumb 빵조각 내비게이션

현재 페이지의 경로를 표시하고, 이전 임의 계층으로 빠르게 돌아갑니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">홈</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">컴포넌트</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">빵조각</span></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">홈</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">컴포넌트</lh-breadcrumb-item>
  <lh-breadcrumb-item>빵조각</lh-breadcrumb-item>
</lh-breadcrumb>
```

`to`가 비어 있지 않고 마지막 항목이 아닐 경우 클릭 가능한 링크로 렌더링되며,
탭 시 `wx.navigateTo`를 사용합니다.

## 접기

`max-items`가 최대 표시 항목 수를 제어합니다(초과 시 중간 항목을 접고 말줄임
버튼을 표시하며, 탭하면 펼칩니다):

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>1단계</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>6단계(현재)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| separator | 구분 기호 | string | `/` |
| max-items | 최대 표시 항목 수(`< 2`면 접지 않음) | number | `0` |

## Breadcrumb-item.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| to | 이동할 페이지 경로(`/`로 시작; 마지막 항목이 아니면 링크로 렌더링) | string | — |

## Breadcrumb-item.slots

| 슬롯 | 설명 |
| --- | --- |
| default | 항목 콘텐츠 |

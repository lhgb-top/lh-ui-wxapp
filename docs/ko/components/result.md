# Result 결과

결과 피드백 페이지: 상태 아이콘 + 제목 + 부제목 + 추가 영역(기본 슬롯), 클래스명과 기본
아이콘은 모두 share core 순수 함수(`getResultClassNames` /
`getResultIconName` 원본)를 사용합니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">제출 성공</div>
      <div class="lh-result__subtitle">신청이 제출되었으며, 영업일 기준 3일 이내에 심사가 완료될 예정입니다</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">제출 실패</div>
      <div class="lh-result__subtitle">네트워크 오류, 잠시 후 다시 시도해 주세요</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-result
  status="success"
  title="제출 성공"
  sub-title="신청이 제출되었으며, 영업일 기준 3일 이내에 심사가 완료될 예정입니다"
>
  <lh-button type="primary" bind:click="onBack">홈으로</lh-button>
</lh-result>
```

## 네 가지 상태

```xml
<lh-result status="success" title="성공"></lh-result>
<lh-result status="warning" title="주의"></lh-result>
<lh-result status="info" title="정보 안내"></lh-result>
<lh-result status="error" title="오류"></lh-result>
```

`icon`을 전달하지 않으면 상태에 따라 기본 아이콘으로 폴백합니다(check / warning / error / info,
share `getResultIconName` 원본).

## 사용자 정의 아이콘

`icon`에 icon-map 내 글리프명을 전달(빈 문자열 = 아이콘 없음):

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="사용자 정의 아이콘"></lh-result>
<lh-result status="success" icon="" title="아이콘 없음"></lh-result>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| status | 상태 `success` / `warning` / `info` / `error` | string | `info` |
| icon | 사용자 정의 아이콘명(icon-map 내 글리프, 빈 문자열 = 아이콘 없음) | string | — |
| icon-size | 아이콘 폰트 크기(px) | number | `64` |
| title | 제목 | string | `''` |
| sub-title | 부제목 | string | `''` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 추가 영역(작업 버튼 등) |

## 플랫폼 내 강등

- 아이콘은 iconfont 글리프만 지원(share 아이콘 세트의 MP 사용 가능 서브셋), 사용자 정의 `icon`은
  icon-map 내 글리프명이어야 하며, 그렇지 않으면 빈 글리프로 렌더링됩니다
- aria 속성은 연결하지 않습니다(MP에는 접근성 속성 채널이 없음)

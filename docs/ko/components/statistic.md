# Statistic 통계 수치

통계 수치를 표시합니다: 제목, 접두어, 정밀도 포맷의 수치와 접미어.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">활성 사용자</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">거래액</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">만</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-statistic title="활성 사용자" value="1234567"></lh-statistic>
<lh-statistic title="거래액" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## 아주 큰 수

`value`에 순수 숫자 문자열을 전달하면 문자열 포맷 경로를 사용하여,
`Number.MAX_SAFE_INTEGER`를 초과해도 정밀도를 잃지 않습니다:

```xml
<lh-statistic title="스노우플레이크 ID 카운트" value="9007199254740993"></lh-statistic>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목(수치 위 한 줄) | string | — |
| value | 통계 수치(문자열로 아주 큰 수 지원) | string / number | `0` |
| precision | 수치 정밀도(소수 자릿수) | number | `0` |
| separator | 천 단위 구분자(빈 문자열이면 그룹화하지 않음) | string | `,` |
| prefix | 접두어(예: ¥) | string | — |
| suffix | 접미어(예: 단위) | string | — |

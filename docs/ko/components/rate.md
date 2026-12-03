# Rate 평점

별점 평가: 정수 별 점선, 문구와 표시는 share core 순수 함수를 사용합니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3점</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값(별 수) | number | `0` |
| max | 최대 별 수 | number | `5` |
| allow-half | 반별(엔드에서는 정수 별 점선으로 강등, 아래 참고) | boolean | `false` |
| readonly | 읽기 전용 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| character | 사용자 정의 문자 | string | `★` |
| show-score | 점수 문구 표시 | boolean | `false` |
| score-template | 점수 템플릿(`{score}` 플레이스홀더) | string | `{score}` |

## 플랫폼 내 강등

- `allow-half` 반별은 엔드에서 정수 별로 강등됩니다: MP 터치 이벤트에는 신뢰할 수 있는
  반픽셀 낙점 판정이 없어, 점선 시 즉 정수 별에 떨어집니다(uniapp 엔드 MP 분기와
  동일한 강등)

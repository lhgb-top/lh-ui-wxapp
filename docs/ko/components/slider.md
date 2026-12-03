# Slider 슬라이더

슬라이더: 터치 드래그 + 트랙 클릭 시 가장 가까운 끝으로 낙점, 백분율과 채우기는
share core 순수 함수를 사용합니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값 | number | `null` |
| min | 최솟값 | number | `0` |
| max | 최댓값 | number | `100` |
| step | 스텝 | number | `1` |
| disabled | 비활성화 | boolean | `false` |
| range | 구간 모드(엔드에 연결되지 않음) | boolean | `false` |
| show-input | 입력 상자 표시(엔드에 연결되지 않음) | boolean | `false` |
| size | 크기 | string | `''` |
| marks | 눈금 표시 | object | `null` |

## 플랫폼 내 강등

- 드래그 중에는 `model-value`를 쓰지 않고, 손을 뗄 때 제출합니다(로컬 미러가 드래그를
  담당)
- 트랙 측정은 첫 상호작용 전에 예열(비동기 SelectorQuery 캐시)
- `range` / `show-input` / `marks`는 엔드에 연결되지 않습니다(MP에는 신뢰할 수 있는
  듀얼 핸들과 입력 상자 연동이 없음)

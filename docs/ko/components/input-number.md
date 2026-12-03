# InputNumber 숫자 입력

숫자 입력: `+/-` 컨트롤 + 키보드 입력 초안. 범위 제약과 스텝은 share core 순수 함수를
사용합니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값 | number \| null | `null` |
| min | 최솟값 | number | `-Infinity` |
| max | 최댓값 | number | `Infinity` |
| step | 스텝 | number | `1` |
| step-strictly | 스텝의 배수만 입력 가능 | boolean | `false` |
| precision | 숫자 정밀도 | number | — |
| disabled | 비활성화 | boolean | `false` |
| size | 크기 | string | `''` |
| controls | +/- 컨트롤 표시 | boolean | `true` |
| placeholder | 자리표시자 | string | `''` |

## 플랫폼 내 강등

- 입력 초안은 포커스 아웃 / 엔터 시 제출되며, uniapp과 동일한 두 단계 제출

# Segmented 세그먼트 선택기

단일 선택 세그먼트: 옵션 정규화와 선택 판정은 share core 순수 함수를 사용합니다.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">일</span>
    <span class="lh-segmented__option">주</span>
    <span class="lh-segmented__option">월</span>
    <span class="lh-segmented__option">년</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | 설명 | Type | Default |
| --- | --- | --- | --- |
| model-value | 바인딩 값 | string \| number | — |
| options | 옵션(`{label, value, disabled?}`) | array | `[]` |
| disabled | 비활성화 | boolean | `false` |
| size | 크기 | string | `''` |

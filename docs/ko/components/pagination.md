# Pagination 페이지 매김

데이터 양이 너무 많을 때, 페이지 매김으로 데이터를 나눕니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## 전체 기능

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

건수 전환은 내장 `picker`(selector 모드)가 담당합니다; 페이지 건너뛰기
입력은 "초안 편집 + confirm/blur 일회성 제출" 방식입니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| total | 전체 건수 | number | `0` |
| page-size | 페이지당 건수 | number | `10` |
| current | 현재 페이지(제어형, `bind:update:current`로 되돌려 전달) | number | `1` |
| page-sizes | 선택 가능한 페이지당 건수 | number[] | `[10, 20, 30, 40]` |
| show-total | 전체 건수 표시 | boolean | `false` |
| show-size-changer | 건수 전환 표시 | boolean | `false` |
| show-jumper | 페이지 건너뛰기 입력 표시 | boolean | `false` |
| simple | 심플 모드 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:current | 현재 페이지 변화 | `{ value }` |
| change | 현재 페이지 변화 | `{ current, pageSize }` |
| update:page-size | 페이지당 건수 변화 | `{ value }` |
| size-change | 페이지당 건수 변화 | `{ pageSize }` |

# VirtualList 가상 목록

고정 높이 가상 목록: `scroll-view`가 스크롤 뷰포트를 지탱 + phantom이
총높이를 지탱 + window translateY로 보이는 구간을 계산(share
`computeRange`가 진원). `item-size` 선언적 고정 높이(동적 높이 모드는
이 플랫폼에 도입되지 않음, 강등 참고).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">항목 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">항목 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">항목 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">항목 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: '목록 항목 ' + (i + 1),
    })),
  },
})
```

항목 문구는 data 항목의 `text` 필드를 사용(미지정 시 `String(item)`로 폴백).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| data | 데이터 소스(항목 문구는 text 필드 사용, String(item)으로 폴백) | array | `[]` |
| height | 컨테이너 높이(숫자는 px) | number \| string | `300` |
| item-size | 고정 높이 모드의 항목 높이 | number | `40` |
| overscan | 오버스캔 항목 수 | number | `2` |

## 플랫폼 내 강등

- `itemSize` 동적 높이는 도입하지 않음: 함수는 properties로 전달할 수 없어
  이 플랫폼에서는 `item-size` 선언적 고정 높이만 지원(MP에는
  ResizeObserver가 없어 uniapp MP 브랜치와 동일한 방침)
- default 슬롯 커스텀 항목 템플릿은 도입하지 않음: MP에는 스코프드 슬롯이
  없어 항목 내부에서 index / item 데이터를 받을 수 없고, 항목 문구는
  text 필드를 사용

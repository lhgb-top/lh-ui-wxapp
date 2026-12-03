# Affix 고정

페이지 요소를 가시 범위 안에 고정합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">상단 고정</span>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법(페이지 단위 스크롤)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>상단 고정</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop`은 사용자 측에서 주입합니다(페이지 스크롤은 `onPageScroll`을 통해,
scroll-view는 `bindscroll`의 `detail.scrollTop`을 통해). 자리 확보 측정은
createSelectorQuery로 수행하며, fixed일 때는 자리 표시 요소를, fixed가 아닐 때는
컴포넌트 자신을 측정합니다(피드백 교착 방지).

## 하단 고정

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

`offset-bottom > 0`이면 하단 고정 판정을 따릅니다(offset-top보다 우선).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| offset-top | 상단 오프셋 | number | `0` |
| offset-bottom | 하단 오프셋(>0이면 하단 고정) | number | `0` |
| target | 스크롤 컨테이너 표시(이 플랫폼에서는 동작하지 않고 API 정렬만을 위함) | string | — |
| scroll-top | 스크롤 높이 주입(판정 구동) | number | `0` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 고정 상태 변화 | `{ fixed }` |

::: tip 플랫폼 내 강등
IntersectionObserver 최적화 경로는 MP에서 지원하지 않아 일괄적으로 스크롤 구동
측정을 따릅니다; `target`(H5 스크롤 컨테이너 선택자)은 이 플랫폼에서 동작하지 않습니다.
:::

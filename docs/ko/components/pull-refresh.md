# PullRefresh 당겨서 새로고침

당겨서 새로고침: 제스처 상태 기계 pulling → loosing → loading → success,
변위 환산과 상태 기계는 모두 `@lh-ui/share/lib/core/pull-refresh/logic`
순수 로직을 소비합니다. 이 엔드의 스크롤 컨테이너는 컴포넌트가 자체
렌더링하는 scroll-view입니다(`refresher-enabled` 계열 prop, 제스처를
직접 작성하지 않음).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">항목 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">항목 2</div>
    <div style="padding: 10px 0;">항목 3</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: uniapp/wxapp은 scroll-view refresher 이벤트
> 매핑을 사용합니다; alipay 엔드에는 refresher가 없어 페이지 수준
> `onPullDownRefresh`로 강등됩니다(페이지 수준 사용법 등록); web
> 세 엔드는 touch 제스처입니다.

## 기본 사용법

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">항목 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## 사용자 정의 헤더

`head` 지명 슬롯이 기본 문구 안내를 대체합니다:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>당겨서 새로고침</text></view>
  <view>콘텐츠</view>
</lh-pull-refresh>
```

## 비활성화

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 새로고침 중(제어형) | `boolean` | `false` |
| head-height | 헤더 높이 / 트리거 역치 px(refresher-threshold에 매핑) | `number` | `50` |
| pulling-text | 당기기 안내(미전달 시 언어 팩 pullRefresh.pulling 사용) | `string` | `''` |
| loosing-text | 놓기 안내(미전달 시 언어 팩 pullRefresh.loosing 사용) | `string` | `''` |
| loading-text | 새로고침 중 안내(미전달 시 언어 팩 pullRefresh.loading 사용) | `string` | `''` |
| success-text | 성공 안내(미전달 시 언어 팩 pullRefresh.success 사용) | `string` | `''` |
| disabled | 당겨서 새로고침 비활성화(refresher-enabled=false) | `boolean` | `false` |
| aria-label | 접근성 이름 | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| input | 새로고침 상태 변화(트리거 시 true로 되돌려 씀; v-model 경로) | `{ value }` |
| refresh | 최상단 도달 시 새로고침 트리거(사용자가 데이터를 가져온 뒤 model-value=false로 설정) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 페이지 콘텐츠 |
| head | 사용자 정의 헤더 |

## 접근성

루트 노드의 `aria-busy`가 새로고침 중을 반영합니다; `aria-label`은
미전달 시 비워 둡니다.

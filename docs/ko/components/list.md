# List 리스트

하단 도달 시 자동 로딩(페이지 매김 스트리밍): `scroll-view`로 동작하며
(`scroll-y` + `lower-threshold` + `bindscrolltolower`), 상태 기계와 하단
도달 게이트는 `@lh-ui/share/lib/core/list/logic`를 소비합니다;
loading 표시는 `lh-spinner`가 인라인으로 담당하고 finished / error
문구는 share 언어 팩을 따릅니다.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">산수 첫 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">화조 두 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">인물 세 번째</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">더 이상 항목이 없습니다</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: 스크롤 컨테이너는 컴포넌트가 자체 렌더링하는
> `scroll-view`입니다(`height` prop이 컨테이너 높이를 지정); 페이지 수준
> 스크롤 시나리오는 사용자 측 페이지의 `onReachBottom`이 자체 구동합니다
> (컴포넌트는 제어 방식으로 동작). `empty-text` / empty 슬롯은 콘텐츠
> 개수를 알 수 없어(미니 프로그램 런타임에서는 기본 슬롯의 자식 노드
> 목록을 가져올 수 없음) 이 엔드에서는 동작하지 않으며, 빈 상태가 필요하면
> `finished`와 자체 렌더링한 `lh-empty`를 사용하세요.

## 기본 사용법

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['산수 첫 번째', '화조 두 번째'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // 데이터 수신: 항목을 추가하고 loading=false; 전부 로드 시 finished=true; 실패 시 error=true
      this.setData({ items: this.data.items.concat(['인물 세 번째']), loading: false })
    }, 800)
  },
})
```

## 실패 시 재시도

`error` 상태에서는 하단에 "로딩 실패, 탭하여 재시도"를 렌더링하며, 탭하면
컴포넌트가 `update:error`를 되돌려 쓰고 `load`를 다시 발생시킵니다
(사용자가 데이터를 가져옵니다).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 로딩 중(하단에 loading 슬롯을 렌더링, 그 사이에는 하단 도달을 반복 발생시키지 않음) | `boolean` | `false` |
| finished | 전부 로드 완료(하단에 "더 이상 항목이 없습니다"를 렌더링, 하단 도달 감시 중지) | `boolean` | `false` |
| error | 로딩 실패(하단에 재시도 진입점을 렌더링, 탭 시 load 재발생) | `boolean` | `false` |
| offset | 하단 도달 미리 간격 px(scroll-view의 lower-threshold에 매핑) | `number` | `100` |
| immediate-check | 마운트 직후 한 번 확인(첫 화면이 하단 도달 가능하면 load 바로 발생) | `boolean` | `true` |
| height | 스크롤 컨테이너 높이 px(0 = 설정하지 않고 사용자 컨테이너 제한에 맡김) | `number` | `0` |
| empty-text | 빈 상태 문구(이 엔드에서는 동작하지 않고 계약 자리만 보존) | `string` | — |
| aria-label | 접근성 이름 | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| load | 하단 도달(또는 마운트 직감 확인 적중): 사용자가 데이터를 가져온 뒤 loading/finished/error를 갱신 | — |
| update:error | error 상태에서 재시도 탭 시 되돌려 씀(`{ value: false }`) | `{ value }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default(기본) | 목록 항목 콘텐츠 |
| loading | 로딩 중 표시(기본 `lh-spinner`) |
| finished | 끝 도달 표시(기본 "더 이상 항목이 없습니다", 언어 팩 사용) |
| error | 실패 표시(기본 "로딩 실패, 탭하여 재시도", 탭 시 load 재발생) |

## 접근성

루트 노드는 `aria-role="feed"`이며, `aria-label`이 전달되지 않으면 share
core의 `getListAria`가 상태에 따라 폴백 안내를 생성합니다(로딩 중 / 끝
도달 / 실패 재시도).

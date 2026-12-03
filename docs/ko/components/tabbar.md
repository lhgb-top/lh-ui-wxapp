# Tabbar 탭 바

앱 수준 하단 내비게이션: `items`가 구동하는 탭 항목 시퀀스(아이콘 + 문구 + 배지 / 점),
활성 항목은 제어형(`model-value`, 범위 초과 시 클램프). fixed 기본값 `true`(z-index 1050,
navbar보다 높고 floating-panel보다 낮음), placeholder 기본값 `true`로 자리를 잡아
무너짐을 방지하고, `safe-area-inset-bottom` 기본값 `true`로 하단 안전 영역을
비워둡니다. 라우팅은 통합하지 않습니다: 전환 시 `select` + `update:model-value`를
발생시키고, 사용 측이 콜백 안에서 `wx.switchTab` 등을 직접 수행합니다.

> **플랫폼 차이(등록)**: 아이콘은 iconfont 글리프 클래스로 렌더링(미니프로그램
> 템플릿은 SVG를 지원하지 않으므로 lh-icon과 동일한 방침); 활성 상태 아이콘 `activeIcon`은
> 미지정 시 `icon`으로 폴백; 플레이스홀더 지오메트리는 본 플랫폼에서 구현
> (`.lh-tabbar__placeholder` 뷰, 높이 50px는 share styles 토큰과 동일한 값).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>홈</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>발견</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>메시지</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>내 정보</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(배지와 점은 절대 배치)</p>

## 기본 사용법

`items`는 탭 항목 목록, `model-value`는 활성 인덱스(제어형, 범위 초과 시 클램프):

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '홈', icon: 'home' },
      { text: '발견', icon: 'find', activeIcon: 'find-fill' },
      { text: '메시지', icon: 'message', dot: true },
      { text: '내 정보', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('전환됨', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## 배지와 점

`badge`는 숫자 배지(`>99`면 `99+`로 표시), `dot`은 점 표시; 둘 다 전달하면 `badge`가
우선합니다:

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '메시지', icon: 'message', badge: 120 },
    { text: '피드', icon: 'find', dot: true },
  ]}}"
/>
```

## 비활성화 항목

`disabled` 항목은 회색으로 표시되고 탭해도 동작하지 않습니다(`select`를 발생시키지 않음):

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '홈', icon: 'home' },
    { text: '비활성화', icon: 'user', disabled: true },
  ]}}"
/>
```

## 비고정 형태

`fixed="{{false}}"`면 문서 흐름을 따라 렌더링(플레이스홀더 없음);
`safe-area-inset-bottom`이 하단 안전 영역 여백을 제어합니다:

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 활성 항목 인덱스(제어형, 범위 초과 시 클램프) | number | `0` |
| items | 탭 항목 목록(아래 표 참고) | array | `[]` |
| fixed | 하단 고정 | boolean | `true` |
| placeholder | fixed일 때 자리를 잡아 무너짐 방지 | boolean | `true` |
| safe-area-inset-bottom | 하단 안전 영역 여백 | boolean | `true` |

### items 항목

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| text | 탭 문구 | string |
| icon | 아이콘 이름(iconfont 글리프 이름) | string |
| activeIcon | 활성 상태 아이콘 이름(미지정 시 icon 사용) | string |
| dot | 점 표시(badge와 상호 배타적, badge가 우선) | boolean |
| badge | 숫자 배지(>99면 99+로 표시; true이면 점으로 표시) | number / true |
| disabled | 이 항목 비활성화(회색, 탭 불가) | boolean |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 탭 전환(비활성화 항목과 동일 항목 재선택은 발생하지 않음) | `{ index, item }` |
| update:model-value | 활성 인덱스 변화(제어형 채널) | `{ value }` |

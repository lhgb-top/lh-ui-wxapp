# Navbar 내비게이션 바

앱 수준 상단 내비게이션: 가운데 제목 + 왼쪽 / 오른쪽 작업(텍스트와
아이콘을 동시에 표시 가능). fixed로 상단 고정 시 자동으로 자리를
차지해 무너짐을 방지합니다(자리 높이 44px, styles 토큰과 동일한 값).
이벤트 `left-click` / `right-click`은 내부 `catchtap`에서 발생하며,
사용자는 콜백 안에서 `wx.navigateBack` 등 내비게이션 동작을 자체
처리합니다.

> **플랫폼 차이(등록)**: fixed와 자리 확보 기하학은 이 엔드에 구현됩니다
> (share styles의 `--fixed` 수정자 클래스 + `.lh-navbar__placeholder` 자리
> 확보 뷰); placeholder는 기본적으로 fixed를 따릅니다(share
> `resolveNavbarProps`가 정규화).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>뒤로</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">lh-ui 컴포넌트 라이브러리</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>설정</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

`title`이 가운데 제목이며, `left-text` / `left-icon`과 `right-text` /
`right-icon` 중 하나라도 비어 있지 않으면 해당 작업 영역을 렌더링합니다:

```xml
<lh-navbar title="lh-ui 컴포넌트 라이브러리" left-text="뒤로" left-icon="arrow-left" />
```

## 왼쪽 / 오른쪽 작업 이벤트

작업 영역의 `catchtap`이 `left-click` / `right-click`을 발생시킵니다
(빈 detail):

```xml
<lh-navbar
  title="상세"
  left-text="뒤로"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## 상단 고정과 자리 확보

`fixed`는 상단을 고정합니다(z-index 1000, floating-panel과 오버레이
스택보다 낮음), `placeholder`는 기본적으로 `fixed`를 따릅니다(자리 확보로
무너짐 방지); 명시적으로 `placeholder="{{false}}"`하면 자리를 차지하지
않습니다(레이아웃을 직접 관리):

```xml
<lh-navbar title="상단 고정" fixed="{{true}}" />
<!-- 동등함 -->
<lh-navbar title="상단 고정" fixed="{{true}}" placeholder="{{true}}" />
```

## 하단 구분선

`bordered`는 기본 `true`(하단 구분선); `bordered="{{false}}"로 끕니다:

```xml
<lh-navbar title="구분선 없음" bordered="{{false}}" />
```

## 사용자 정의 제목 슬롯

`title`을 전달하지 않으면 기본 슬롯이 제목 영역의 콘텐츠를 담당합니다:

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>사용자 정의 제목</text>
  </view>
</lh-navbar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 가운데 제목 | string | `''` |
| left-text | 왼쪽 버튼 텍스트(left-icon과 동시 표시 가능) | string | `''` |
| left-icon | 왼쪽 아이콘 이름(iconfont 글꼴 이름) | string | `''` |
| right-text | 오른쪽 버튼 텍스트(right-icon과 동시 표시 가능) | string | `''` |
| right-icon | 오른쪽 아이콘 이름(iconfont 글꼴 이름) | string | `''` |
| bordered | 하단 구분선 | boolean | `true` |
| fixed | 상단 고정 | boolean | `false` |
| placeholder | fixed일 때 자리 확보로 무너짐 방지(기본값은 fixed와 동일) | boolean | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 제목 영역(title을 전달하지 않았을 때 적용) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| left-click | 왼쪽 작업 탭(showLeft 게이트로 렌더링 제어) | — |
| right-click | 오른쪽 작업 탭(showRight 게이트로 렌더링 제어) | — |

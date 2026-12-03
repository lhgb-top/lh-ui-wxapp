# NoticeBar 공지 표시줄

전광판 방송: 콘텐츠가 컨테이너를 넘칠 때 가로로 스크롤합니다(오른쪽
끝에서 들어와 왼쪽 끝으로 나가며, 이음새 없이 반복), 정지 모드와 여러 줄
쌓기도 지원합니다. `closeable` 닫기 버튼은 `close`를 발생시킨 뒤 내부적으로
숨겨집니다; `replay` 메서드로 재생할 수 있습니다(`replay`를 발생시키고
다시 측정하여 시작).

> **플랫폼 차이(등록)**: MP 엔드의 스크롤은 **setData 구동**입니다 —
> web 엔드는 CSS animation / rAF를 사용하지만, 이 엔드는 30ms 틱마다
> `speed` × 30 / 1000 px씩 전진하며, 기하학(스크롤 필요 여부, 한 바퀴
> 길이, 반복 텍스트 복사 수)은 모두 share core/notice-bar 순수 함수가
> 계산합니다. **여러 줄 문구(`\n` 구분)는 정적으로 쌓입니다**, 스크롤은
> 한 줄 시나리오에서만 구동됩니다(여러 줄 스크롤은 좁은 화면 엔드에서
> 읽는 의미가 없어, 엔드 내 등록 방침입니다).

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">시스템 공지: lh-ui 패밀리에 다섯 개의 새로운 컴포넌트 그룹이 추가되었습니다. 체험해 보세요.</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(스크롤은 런타임 동작)</p>

## 기본 사용법

`text`는 방송 문구이며, `mode`의 기본값은 `roll`입니다(콘텐츠가 넘칠 때
스크롤, 속도 60px/s, 첫 재생 지연 1000ms):

```xml
<lh-notice-bar text="시스템 공지: lh-ui 패밀리에 다섯 개의 새로운 컴포넌트 그룹이 추가되었습니다. 체험해 보세요." />
```

## 왼쪽 아이콘과 닫기 버튼

`left-icon`은 공지 아이콘 이름(iconfont 글꼴 이름)입니다; `closeable`은
오른쪽 닫기 버튼을 렌더링하며, 탭하면 `close`를 발생시킨 뒤 컴포넌트가
내부적으로 숨겨집니다:

```xml
<lh-notice-bar
  text="닫을 수 있는 공지"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## 정지 모드

`mode="none"`이면 콘텐츠가 정지된 상태로 표시됩니다(넘치지 않을 때는
roll 모드도 마찬가지로 정지):

```xml
<lh-notice-bar text="정지 공지" mode="none" />
```

## 속도와 첫 재생 지연

`speed`는 스크롤 속도(px/s), `delay`는 첫 재생 지연(ms)입니다:

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## 재생

`selectComponent`로 컴포넌트 인스턴스를 얻은 뒤 `replay` 메서드를
호출합니다(`replay` 이벤트를 발생시키고 다시 측정하여 스크롤을 시작):

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('재생')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## 여러 줄 문구

`\n`으로 구분된 문구는 줄마다 정적으로 쌓입니다(엔드 내 등록 방침,
스크롤하지 않음):

```xml
<lh-notice-bar text="{{'첫 번째 줄 공지\n두 번째 줄 공지'}}" mode="none" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| text | 방송 문구(`\n`으로 여러 줄일 때 줄마다 렌더링) | string | `''` |
| mode | 방송 모드(`roll` 전광판 / `none` 정지) | string | `'roll'` |
| speed | 스크롤 속도 px/s | number | `60` |
| delay | 첫 재생 지연 ms | number | `1000` |
| closeable | 오른쪽 닫기 버튼 | boolean | `false` |
| left-icon | 왼쪽 공지 아이콘 이름(iconfont 글꼴 이름) | string | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| close | 닫기 버튼 탭(내부적으로 숨김) | — |
| replay | 재생(`replay` 인스턴스 메서드가 트리거) | — |

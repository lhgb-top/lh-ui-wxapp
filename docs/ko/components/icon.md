# Icon 아이콘

미니 프로그램은 `<svg>`를 지원하지 않아, 아이콘은 **iconfont 글꼴**을 사용합니다
(base64로 내장되어, 글꼴 파일 의존 없이 자급자족합니다).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 사용 전 `app.wxss`에서 iconfont를 가져와야 합니다(WXSS `@import`는 npm 패키지명을
> 해석하지 않으므로, `miniprogram_npm` 기준 상대 경로로 가져와야 합니다.
> [설치 문서](/ko/guide/installation) 참조):
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## 크기

`size`가 숫자이면 px로 렌더링합니다(`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 색상

색상은 인라인 `style`을 사용합니다(WXSS에는 currentColor 상속 의미가 없어,
클래스로 색상을 전달할 수 없습니다):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| name | 아이콘명(share의 `LH_ICON_SVGS_CONST` 목록) | string | — |
| size | 크기(숫자 px) | number / string | 글꼴 크기 상속 |
| color | 색상(CSS color 값) | string | 색상 상속 |

## 설명

아이콘 소스는 `@lh-ui/share`의 `src/core/icon/svgs.ts`에 있으며, 이 저장소의
`build:iconfont`가 base64 ttf로 컴파일합니다. 새 아이콘을 추가할 때는 share를
수정한 뒤 빌드를 다시 실행하세요.

# Divider 구분선

콘텐츠를 구분하는 선으로, 가로 / 세로와 문구 포함 형태를 지원합니다.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">섹션 1</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">섹션 2</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## 문구 포함

> 플랫폼 내 차이: vue3 / uniapp 환경은 기본 슬롯으로 문구를 지탱하지만, 미니 프로그램은
> 슬롯에 콘텐츠가 있는지 탐지할 수 없어 이 플랫폼의 동등 prop는 `text`이며, 슬롯
> 콘텐츠는 문구 뒤에 이어 붙여 표시됩니다.

```xml
<lh-divider text="섹션 1"></lh-divider>
<lh-divider text="왼쪽" label-position="left"></lh-divider>
<lh-divider text="점선" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| direction | 방향(horizontal / vertical) | string | `horizontal` |
| dashed | 파선 | boolean | `false` |
| text | 문구(플랫폼 내 동등 형태, 위쪽 차이 설명 참조) | string | — |
| label-position | 문구 정렬(left / center / right) | string | `center` |
| border-style | 테두리 스타일(dashed / dotted), dashed보다 우선 | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | text 문구 뒤에 이어 붙일 콘텐츠(미니 프로그램은 슬롯 콘텐츠를 감지할 수 없으므로 주 문구는 text prop를 사용하세요) |

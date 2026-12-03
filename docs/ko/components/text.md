# Text 텍스트

텍스트 타이포그래피: 레벨(h1~h6 / p / caption), 시맨틱 색상, 불린 수식, 생략과
복사는 모두 share core 순수 함수를 거칩니다(`getTextClassNames` /
`getEllipsisStyle`가 진원).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">水墨风骨 · 제목 1</span>
    <span class="lh-text lh-text--h2">제목 2</span>
    <span class="lh-text lh-text--h3">제목 3</span>
    <span class="lh-text lh-text--p">본문(p, 기본 레벨)</span>
    <span class="lh-text lh-text--caption">보조 설명 작은 글자(caption)</span>
    <span class="lh-text lh-text--secondary">보조 텍스트</span>
    <span class="lh-text lh-text--success">성공 텍스트</span>
    <span class="lh-text lh-text--strong">굵게</span>
    <span class="lh-text lh-text--mark">강조 표시</span>
    <span class="lh-text lh-text--code">코드 형태</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-text level="h2">제목 2</lh-text>
<lh-text>본문(기본 p 레벨)</lh-text>
<lh-text level="caption">보조 설명 작은 글자</lh-text>
```

## 시맨틱 색상과 불린 수식

```xml
<lh-text type="secondary">보조 텍스트</lh-text>
<lh-text type="success">성공 텍스트</lh-text>
<lh-text type="warning">경고 텍스트</lh-text>
<lh-text type="danger">위험 텍스트</lh-text>

<lh-text strong="{{true}}">굵게</lh-text>
<lh-text italic="{{true}}">이탤릭</lh-text>
<lh-text underline="{{true}}">밑줄</lh-text>
<lh-text mark="{{true}}">강조 표시</lh-text>
<lh-text code="{{true}}">코드 형태</lh-text>
<lh-text disabled="{{true}}">비활성화</lh-text>
```

## 텍스트 생략

`ellipsis`에 `true`를 전달하면 한 줄 생략, 숫자를 전달하면 여러 줄 생략 줄 수입니다
(상한 10, 초과 시 share `getEllipsisRows` 방침에 따라 클램프):

```xml
<lh-text ellipsis="{{true}}">한 줄 생략: 이 텍스트는 길어서 컨테이너 너비를 초과하면 말줄임표로 끝납니다.</lh-text>
<lh-text ellipsis="{{2}}">두 줄 생략: 이 텍스트는 길어서 두 줄을 초과하면 말줄임표로 끝납니다.</lh-text>
```

## 복사 가능

`copyable`을 켜면 복사 버튼을 렌더링합니다(`bind:copy` 콜백으로 실제 기록된
텍스트를 받음):

```xml
<lh-text copyable="{{true}}" copy-text="복사할 텍스트 내용" bind:copy="onCopy">
  복사 버튼이 있는 텍스트
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('복사 완료:', event.detail?.text ?? '')
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| level | 타이포그래피 레벨 `h1`~`h6` / `p` / `caption` | string | `p` |
| type | 시맨틱 색상 `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | 굵게 | boolean | `false` |
| italic | 이탤릭 | boolean | `false` |
| underline | 밑줄 | boolean | `false` |
| mark | 강조 표시 | boolean | `false` |
| code | 코드 형태 | boolean | `false` |
| ellipsis | 생략: `true`면 한 줄, 숫자는 여러 줄 줄 수(상한 10) | boolean / number | `false` |
| copyable | 복사 가능 | boolean | `false` |
| copy-label | 복사 버튼 문구 | string | `复制` |
| copy-text | 복사 콘텐츠(이 플랫폼의 복사 출처, 플랫폼 내 강등 참고) | string | `''` |
| disabled | 비활성화(복사 버튼 미렌더링) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| bind:copy | 복사 성공(실제로 클립보드에 기록된 후 발생) | `{ text }` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 텍스트 콘텐츠 |

## 플랫폼 내 강등

- `copy-text` 미전달 시 빈 문자열로 폴백하고 경고: MP에는 슬롯 텍스트 탐지
  능력이 없어 기본 슬롯의 문구가 논리층에 닿지 않고, `copy-text`가 이
  플랫폼에서 복사 콘텐츠의 유일한 신뢰 가능한 출처입니다
- expand / 접기 상호작용은 도입하지 않음(slot 콘텐츠 측정 능력 없음)
- 생략 / 밑줄 수식은 빌드 시 패치를 거쳐 `.lh-text__content` text 노드에
  적용(MP view에는 텍스트 장식과 생략 렌더링 능력이 없음); 여러 줄 생략
  인라인 스타일은 share `getEllipsisStyle`가 산출(`-webkit-line-clamp`)
- aria 속성은 도입하지 않음(MP에는 접근성 속성 채널이 없음)

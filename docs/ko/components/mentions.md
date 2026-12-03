# Mentions 멘션

@ 멘션 입력 상자: 멘션 컨텍스트 / 후보 필터링 / 선택사항 되돌려 쓰기는
모두 share core 순수 함수(`getMentionContext` / `insertMention` /
`filterMentionOptions` 원본)를 따릅니다.

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="검토 요청 @김철수">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">김철수</div>
    <div class="lh-mentions__option lh-mentions__option--selected">이영희</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">박민수(비활성화)</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="입력 @ 멤버 목록 호출"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: '김철수', value: 'zhangsan' },
      { label: '이영희', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('선택:', event.detail?.option)
  },
})
```

텍스트 끝에 `@`를 입력하면 후보 패널이 나타납니다; 이어서 입력하면 후보가
필터링됩니다. share 계약: 텍스트에 되돌려 쓰이는 것은
`prefix + label + 공백`입니다(사람이 읽을 수 있는 `@김철수`), 기계 식별자
`value`는 `select` 이벤트로 전달됩니다.

## 여러 줄

`multiline`을 켜면 입력 상자가 textarea 형태가 됩니다:

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 텍스트(@ 세그먼트 포함) | string | `''` |
| options | 후보 멤버(label은 표시와 되돌려 쓰기, value는 기계 식별자; disabled 가능) | array | `[]` |
| prefix | 트리거 문자 | string | `@` |
| placeholder | 플레이스홀더 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| multiline | 여러 줄(textarea 형태) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 텍스트 변화 | `{ value }` |
| change | 텍스트 변화 | `{ value }` |
| select | 후보 멤버 선택 | `{ option }` |
| visible-change | 패널 표시 / 숨김 | `{ visible }` |

## 플랫폼 내 강등

- 커서 위치를 읽을 수 없습니다: MP `<input>`의 bindinput에는 커서 위치가
  없어 항상 텍스트 끝을 커서로 간주합니다 — "텍스트 끝에서 @ 트리거"
  형태만 지원하며, 커서 중간 위치의 @ 트리거는 지원하지 않습니다
  (uniapp MP 브랜치와 동일한 방침)
- 키보드 내비게이션은 연결하지 않습니다(MP에는 키보드 이벤트가 없음);
  aria 속성도 연결하지 않습니다(MP에는 접근성 속성 채널이 없음)
- 페이지 내 투명 마스크 `__mask`와 추천 목록 스크롤 컨테이너 `__options`는
  빌드 시 패치입니다(uniapp은 SFC 인라인 스타일에 작성, AGENTS.md
  레드라인 2 등록 참조)

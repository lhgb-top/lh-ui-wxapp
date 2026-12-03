# InputTag 태그 입력

태그 형태로 텍스트 그룹을 입력합니다: 제출 / 삭제는 모두 share core 순수 함수를
따릅니다(`insertInputTag` / `removeInputTag` / `getInputTagClassNames` 진원).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">水墨</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">丹青</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="입력 후 키보드 완료 키를 누르세요">
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="입력 후 키보드 완료 키를 누르세요"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['水墨'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## 트리거 키

`trigger`가 제출 방식을 지정합니다: `enter`(기본값, 소프트 키보드 완료 키),
`comma`(영문 쉼표를 입력하면 즉시 제출), `space`(공백을 입력하면 즉시 제출):

```xml
<lh-input-tag trigger="comma" placeholder="입력 후 영문 쉼표를 입력하세요"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="입력 후 공백을 입력하세요"></lh-input-tag>
```

## 상한 / 중복 / 읽기 전용 / 비활성화

```xml
<lh-input-tag max="{{3}}" placeholder="최대 3개 태그"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['읽기 전용 항목']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['비활성화 항목']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 태그 | string[] | `[]` |
| trigger | 제출 트리거 키 `enter` / `comma` / `space` | string | `enter` |
| placeholder | 자리표시자 | string | `''` |
| max | 태그 상한(양수가 아니면 제한 없음) | number | `0` |
| allow-duplicate | 중복 태그 허용 | boolean | `false` |
| readonly | 읽기 전용(입력 상자와 닫기 버튼을 렌더링하지 않음) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 태그 변화 | `{ value }` |
| change | 태그 변화 | `{ value }` |
| add | 단일 태그 제출 | `{ tag }` |
| remove | 단일 태그 제거 | `{ tag }` |

## 플랫폼 내 강등

- 키보드 내비게이션 / backspace 끝 태그 삭제는 미지원: MP `<input>`에는 키 이벤트가
  없으며, enter는 `bindconfirm`(소프트 키보드 완료 키)을 사용하고, comma / space는
  입력값 끝 문자 판정을 사용합니다. 태그 삭제는 `__tag-close` 탭을 사용합니다
- 전환 애니메이션은 바인딩하지 않으며, aria 속성은 미지원(MP 접근성 속성 채널)

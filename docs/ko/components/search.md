# Search 검색

검색 상자: input의 검색 의미 껍데기(모양 + 검색 키 + 취소). 디바운스 트리거(창 내 여러 번
입력이 한 번의 `modelValue` 쓰기로 병합), 클래스명과 지우기 표시 여부는 모두
`@lh-ui/share/lib/core/search/logic` 순수 로직을 소비합니다. 입력은 네이티브 input
(`confirm-type="search"`, `bindconfirm`이 `search` 이벤트로 매핑)입니다.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">검색어를 입력하세요</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: 검색 키는 네이티브 input의 `confirm-type="search"` +
> `bindconfirm`로 처리합니다(web 3종은 Enter 키). 읽기 전용 / 비활성화 상태에서도
> 지우기 버튼은 마찬가지로 표시되지 않습니다(순수 함수 파생 일치).

## 기본 사용법

```xml
<lh-search
  model-value="{{value}}"
  placeholder="검색어를 입력하세요"
  aria-label="상품 검색"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## 네모 모서리와 취소 버튼

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="취소" bindcancel="onCancel" />
```

`cancel-text`에 빈 문자열이 아닌 값을 전달해야 취소 버튼이 렌더링됩니다(클릭 시
`cancel` 이벤트 트리거).

## 비활성화와 읽기 전용

```xml
<lh-search model-value="고정 어휘" disabled="{{true}}" />
<lh-search model-value="읽기 전용 어휘" readonly="{{true}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 검색어(제어형) | `string` | `''` |
| placeholder | 플레이스홀더 문구 | `string` | `''` |
| shape | 모양 | `"round" \| "square"` | `'round'` |
| clearable | 값이 있을 때 지우기 버튼 표시 | `boolean` | `true` |
| disabled | 비활성화 | `boolean` | `false` |
| readonly | 읽기 전용(포커스 가능, 입력 불가) | `boolean` | `false` |
| max-length | 최대 입력 길이(0 = 자르지 않음) | `number` | `0` |
| cancel-text | 취소 버튼 문구(전달하지 않음 / 빈 문자열 = 렌더링하지 않음) | `string` | `''` |
| aria-label | 접근성 이름(전달하지 않으면 placeholder / 값으로 폴백) | `string` | `''` |

## Events

| 이벤트 | 설명 | detail |
| --- | --- | --- |
| input | 검색어 변화(디바운스 병합 후 쓰기, v-model 경로) | `{ value }` |
| search | 검색 제출(네이티브 input confirm-type=search) | `{ value }` |
| cancel | 취소 버튼 클릭 | — |
| clear | 지우기 버튼 클릭(지운 후 빈 문자열로 쓰기) | — |
| focus | 포커스 | — |
| blur | 포커스 아웃(포커스 아웃 전 대기 중인 디바운스값 flush) | — |

## 접근성

루트 노드 `aria-role="searchbox"`, `aria-label`을 전달하지 않으면
`aria-label > placeholder > 값` 순으로 폴백합니다. 지우기 버튼에는 별도의
`aria-label="지우기"`가 있습니다.

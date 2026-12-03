# Collapse 접기 패널

접기 패널로 콘텐츠 영역을 수납합니다. 활성 키 전환 / 아코디언 / 항목 클래스명은 모두
share core 순수 함수(`toggleCollapseKey` / `getCollapseItemClassNames` 진짜 원본)를
거칩니다.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">일관성 Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">실제 생활과 일치: 실제 생활의 흐름, 논리와 일치하며 사용자에게 익숙한 언어와 개념을 따릅니다.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">피드백 Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="일관성 Consistency" name="1">
    실제 생활과 일치: 사용자에게 익숙한 언어와 개념을 따릅니다.
  </lh-collapse-item>
  <lh-collapse-item title="피드백 Feedback" name="2">
    제어 피드백: 인터페이스 스타일과 인터랙션 모션으로 사용자가 자신의 조작을 명확하게 인식할 수 있게 합니다.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('활성 키 변경:', event.detail?.value ?? [])
  },
})
```

제어하지 않는 관점: `model-value`가 비어 있지 않을 때 제어형이 적용되고, 그렇지 않으면
`default-active-keys`로 내부 상태를 초기화합니다. 전환 시 `update:model-value`와
`change`가 함께 발생합니다.

## 아코디언

`accordion`을 켜면 동시에 하나의 활성 항목만 유지합니다(모두 접기 허용):

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="첫 번째 항목" name="1">콘텐츠 1</lh-collapse-item>
  <lh-collapse-item title="두 번째 항목" name="2">콘텐츠 2</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title`은 제목 폴백 문구(`title` 슬롯 우선); `name`은 항목의 고유 키이며
미전달 시 relations 순서로 폴백; `disabled`는 전환을 비활성화합니다.

## Props —— Collapse

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 제어형 활성 키(단일 값 또는 배열; 비어 있지 않을 때 제어형 적용) | string / number / array | `[]` |
| accordion | 아코디언(동시에 하나의 활성 항목만 유지, 0개 열기 허용) | boolean | `false` |
| default-active-keys | 초기 활성 키(제어하지 않는 관점의 내부 상태 초깃값) | array | `[]` |

## Props —— CollapseItem

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목(title 슬롯의 폴백 문구) | string | `''` |
| disabled | 비활성화(전환 불가) | boolean | `false` |
| name | 고유 키(미전달 시 relations 순서로 폴백) | string / number | — |

## Events —— Collapse

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 활성 키 변경 | `{ value }` |
| change | 활성 키 변경 | `{ value }` |

## Events —— CollapseItem

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| bind:click | 헤더 탭(비활성화 상태에서는 발생하지 않음) | `{ key }` |

## Slots —— CollapseItem

| 슬롯 | 설명 |
| --- | --- |
| default | 접기 콘텐츠 |
| title | 제목(title prop으로 폴백) |

## 플랫폼 내 강등

- 높이 전환 애니메이션은 도입하지 않음: share는 `grid-template-rows` 0fr/1fr 기법으로 JS 없이
  높이를 측정하여 전환하지만, 이 플랫폼의 콘텐츠 영역은 `wx:if`로 직접 열고 닫으며(애니메이션 없음),
  화살표 회전 수식어 클래스는 여전히 적용
- aria 속성은 도입하지 않음(MP에는 접근성 속성 채널이 없음)

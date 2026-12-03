# Descriptions 설명 목록

테이블 레이아웃으로 그룹화된 읽기 전용 정보를 표시: 라벨 + 콘텐츠, 다중 열과 열 확장을
지원합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">계정 정보</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">사용자 이름</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">역할</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">유지보수자</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-descriptions
  title="계정 정보"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '사용자 이름', value: 'lhgb' },
      { label: '역할', value: '유지보수자' },
      { label: '리포지터리', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## 테두리 포함

```xml
<lh-descriptions title="테두리 포함" column="2" border items="{{items}}"></lh-descriptions>
```

항목은 `span` 단위로 정규화하여 줄바꿈(기본 1, 열 너비 초과 시 클램프), 마지막 줄이
가득 차지 않으면 자동으로 빈칸을 채웁니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목 | string | — |
| column | 줄당 열 수 | number | `3` |
| border | 테두리 표시 | boolean | `false` |
| items | 항목 목록(`label` / `value` / `span`) | array | `[]` |

## Items 필드

| 필드 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| label | 항목 라벨 | string | — |
| value | 항목 콘텐츠 | string / number | — |
| span | 차지하는 열 수(기본 1, column 초과 시 클램프) | number | — |

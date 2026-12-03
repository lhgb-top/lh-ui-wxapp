# IndexBar 인덱스 바

연락처식 인덱스 바: 오른쪽 알파벳 인덱스 + 그룹 앵커 위치 이동. scroll-spy 활성
환산(`resolveActiveIndex`)과 터치 환산(`hitIndexBar`)은 모두
`@lh-ui/share/lib/core/index-bar/logic` 순수 로직을 소비합니다. 이 끝 단의
스크롤 컨테이너는 컴포넌트가 자체 렌더링하는 scroll-view입니다(`scroll-into-view`
앵커 위치 이동 + `bindscroll` 구동 scroll-spy, 앵커 측정은 createSelectorQuery
컴포넌트 스코프를 사용).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">아백</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">아황</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">백주</div>
      <div style="padding:10px 0;">박하</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: 이 끝 단의 앵커 위치 이동은 scroll-into-view로 통일,
> 앵커 측정은 createSelectorQuery(컴포넌트 스코프)를 사용합니다. web 3개 끝 단은
> DOM scrollTo이며, uniapp도 마찬가지로 scroll-view 컨테이너이고, alipay는 해당
> 문서를 참조하세요.

## 기본 사용법

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## 커스텀 강조 색상

```xml
<lh-index-bar index-list="{{['갑', '을', '병']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="갑"><lh-index-bar-item>갑일</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="을"><lh-index-bar-item>을일</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="병"><lh-index-bar-item>병일</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index-list | 인덱스 항목 배열(미전달 시 기본 A-Z 26항목, 빈 배열이면 측면바 렌더링 없음) | `string[] \| null` | A-Z |
| sticky | 앵커 그룹 헤더 상단 고정(등록: 이 끝 단은 CSS 방식을 유지) | `boolean` | `true` |
| sticky-offset-top | 상단 고정 오프셋 px(내비게이션 바 자리표시자용) | `number` | `0` |
| highlight-color | 활성 인덱스 강조 색상(미전달 시 indexBar.highlightColor 토큰 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 측면바 인덱스 항목 탭 / 터치 | `{ index: string }` |

## Slots

| 이름 | 설명 | 전달 값 |
| --- | --- | --- |
| default | 그룹 내용(lh-index-bar-group / lh-index-bar-item 쌍) | — |
| item | 커스텀 인덱스 항목 렌더링 | `index` |

## LhIndexBarGroup Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index | 그룹 인덱스 키(indexList 항목과 정렬, 필수) | `string` | — |

## LhIndexBarItem Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| disabled | 비활성화(대비 감소) | `boolean` | `false` |

## 접근성

루트 노드 `aria-role="navigation"` + `aria-label="索引栏"`.

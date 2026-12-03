# Ellipsis 텍스트 생략

텍스트 생략: 여러 줄은 CSS `line-clamp`를 우선합니다(줄 수는 `--lh-ellipsis-rows` CSS 변수로 구동),
`position="middle"`은 JS 잘라내기를 사용합니다(`truncateMiddle`, 전 끝 단 일치). 펼치기/접기,
중간 생략, 커스텀 action 시나리오를 제공합니다(한 줄 순수 생략은 여전히 Text 컴포넌트의 ellipsis를 사용).

> **플랫폼 차이(등록)**: 이 끝 단에는 플랫폼 특화가 없습니다 — end 위치는 WXSS가 지원하는
> `-webkit-line-clamp`를 사용하고, middle 위치는 share core의 `truncateMiddle` JS 잘라내기를
> 사용합니다. 잘라내기와 상태 환산은 모두 share core 순수 함수를 재사용합니다.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui 는 크로스엔드 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui 는 크로스엔드 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui 는…문서 사이트 10개 완비</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui 는 크로스엔드 컴포넌트 라이브러리 패밀리…<span style="color:#2b4c7c;font-size:12px;">펼치기</span></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 제어 펼침

`expanded` 속성을 전달하면 제어형이 되며, `change` 이벤트는 action을 탭할 때마다
트리거됩니다. 사용자는 이에 따라 `expanded`를 되돌아 쓸 수 있습니다:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용 | `string` | `''` |
| rows | 접혔을 때 보이는 줄 수(>= 1, 잘못된 값은 1로 정규화) | `number` | `1` |
| expandable | 펼치기 / 접기 action 렌더링 | `boolean` | `false` |
| expanded | 펼침 상태(제어형, 전달하지 않으면 내부에서 자체 관리) | `boolean` | — |
| action-text | action 문구(미전달 시 i18n ellipsis.expand / collapse를 사용) | `string` | `''` |
| position | 잘라내기 위치, end는 CSS line-clamp, middle은 한 줄 JS 잘라내기 | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | 접근성 라벨(미전달 시 내용 앞 40자 요약 사용) | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 펼침 상태 변화(action을 탭할 때마다) | `{ expanded: boolean }` |
| clickaction | action 탭(change와 동시에 트리거) | `{}` |

## 접근성

action은 별도의 `text` 노드(`aria-role="button"`)이며, `aria-expanded`는 펼침 상태와
동기화됩니다. 루트 노드는 `aria-role="text"` + `aria-label`이며, 기본적으로 내용 앞
40자 요약을 사용합니다.

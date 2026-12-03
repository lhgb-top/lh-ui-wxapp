# FloatingPanel 플로팅 패널

하단 플로팅 패널: 앵커 단계에 높이를 스냅하고, 헤더 손잡이(또는 콘텐츠 영역 전체)를
드래그하여 손가락을 따라가며, 손을 떼면 가장 가까운 단계에 스냅합니다.
필터 패널, 상세 보충, 하단 작업 등의 시나리오에 사용합니다.

> **플랫폼 차이(등록)**: root 노드의 `position: fixed`는 share styles
> `.lh-floating-panel`이 제공하며(bottom: 0, left/right: 0), 높이는 인라인
> style이 담당합니다(스냅 단계의 px). 드래그 중에는 `--dragging`을 겹쳐
> 높이 전환을 끄고 손가락을 따라가게 합니다(share styles의 전환은 JS가 구동하는
> 드래그 상태 스위치에 맡깁니다). 미니 프로그램에는 touch 이벤트만 있고
> pointer가 없으므로, `touches[0].clientY`를 share `computeDragHeight`로
> 환산하여 패널 높이를 구합니다. wxml에서는 함수를 호출할 수 없어, 단계 높이 /
> 클래스명 / 접근성 라벨은 logic 층
> `createLhFloatingPanelViewState`가 사전 계산한 뒤 템플릿으로 직접 전달합니다.
> 뷰포트 높이는 `wx.getWindowInfo().windowHeight`를 사용하며
> (`getSystemInfoSync`이 폴백), 제어형이 우선합니다: `model-value`가 변하면
> 패널 높이를 다시 계산합니다.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">페이지 내용</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>단계 0 · 높이 60px(기본 앵커 [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">위로 드래그하면 높아짐 · 아래로 드래그하면 낮아짐 · 손을 떼면 가장 가까운 단계에 스냅</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

기본 앵커 `[60, '40%']`(40%는 뷰포트 높이 기준 px로 환산), `model-value`가
현재 스냅 단계를 제어합니다(제어형, 기본 0). 헤더 손잡이를 드래그하여 손가락을
따라가고, 손을 떼면 가장 가까운 단계에 스냅하며 `change` / `heightChange`를
브로드캐스트합니다:

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>콘텐츠</view>
</lh-floating-panel>
```

## 커스텀 앵커

`anchors`는 숫자 px 또는 `'퍼센트'` 문자열(뷰포트 높이 기준으로 환산)이며,
오름차순으로 중복이 제거됩니다. 빈 배열은 기본 `[60, '40%']`로 되돌아갑니다:

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default`는 패널 콘텐츠이며, `header`는 기본 손잡이를 덮어씁니다
(미전달 시 `lh-floating-panel__handle`을 렌더링):

```xml
<lh-floating-panel>
  <view slot="header">여기를 드래그하세요</view>
  <view>콘텐츠</view>
</lh-floating-panel>
```

## 헤더만 드래그

`content-draggable=false`이면 콘텐츠 영역은 순수 스크롤 컨테이너가 되며,
드래그는 헤더 손잡이로만 제한됩니다:

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## 안전 영역과 비활성화

`safe-area-inset-bottom`(기본 true)은 `--safe-area` 하단 여백을 겹칩니다.
`disabled`는 드래그를 비활성화합니다(패널은 현재 단계에 고정):

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## 이벤트

| 이벤트 | 설명 | detail |
| --- | --- | --- |
| `update:model-value` | 손을 떼어 스냅한 뒤 제어 단계를 되돌아 씀 | `{ value: index }` |
| `change` | 스냅 단계 변화(손을 뗄 때 발생) | `{ index }` |
| `heightChange` | 패널 높이 변화(손을 뗄 때 발생) | `{ height }` |

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| anchors | 스냅 높이 배열(숫자 px 또는 '퍼센트', 빈 값이면 기본 `[60, '40%']`로 폴백) | `Array<number \| string>` | `[]` |
| model-value | 현재 스냅 단계 인덱스(제어형, 범위를 벗어나면 클램프) | `number \| null` | `0` |
| content-draggable | 콘텐츠 영역 드래그 가능(false이면 헤더만) | `boolean` | `true` |
| safe-area-inset-bottom | 하단 안전 영역 여백 | `boolean` | `true` |
| disabled | 드래그 비활성화 | `boolean` | `false` |

## 접근성

루트 노드 `aria-role="region"` + `aria-label`(폴백「悬浮面板 第 i / N 档」).

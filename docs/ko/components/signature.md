# Signature 서명

서명 캔버스: 터치 필적이 이차 베지어 곡선으로 매끄럽게 처리(증분 그리기)되어 실시간으로
표시되며, 실행 취소, 지우기, 지우개와 임시 이미지 내보내기를 지원합니다. 폼의 손글씨
서명, 확인 회신 등의 시나리오에 사용됩니다. canvas 2d 형태이며, 필적은 share
core/signature 순수 함수로 구동됩니다.

> **플랫폼 차이(등록)**: 이 엔드는 **canvas 2d 형태**입니다 — 미니 프로그램에는 touch
> 이벤트만 있고(pointer 없음), `touches[0].clientX/Y`는 뷰포트 좌표이므로 컴포넌트
> 계층에서 캔버스 레이아웃 오프셋을 빼 캔버스 좌표계로 정규화합니다(ctx는 이미 dpr 기준으로
> scale되어 있으며, 물리 픽셀 환산은 ctx.scale이 담당, lh-chart / lh-qrcode와 동일한
> 기준). wxml에서는 함수를 호출할 수 없어, 캔버스 높이 / 빈 상태 / 접근성 레이블은
> logic 계층의 `createLhSignatureViewState`가 사전 계산 후 템플릿에 직접
> 전달합니다. **내보내기 기준**: canvas 2d에는 동기 `toDataURL`이 없어, 엔드 측
> `toDataURL(type?, quality?)`는 `wx.canvasToTempFilePath`로 비동기 내보내기하며,
> 결과는 `export` 이벤트를 통해 `{ url, tempFilePath }`로 전달됩니다(실패 시 경고만
> 하고 오류를 던지지 않음).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        서명하세요
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">선 너비 3 · 높이 200 · 보조선</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

기본 선 너비 3, 캔버스 높이 200(너비는 부모 컨테이너에 의해 100%). `selectComponent`로
컴포넌트 메서드를 호출합니다: `undo()` 실행 취소, `clear()` 지우기, `isEmpty()` 빈 확인,
`toDataURL(type?, quality?)` 내보내기:

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // 마지막 획 실행 취소
sig.clear()                     // 캔버스 지우기
sig.isEmpty()                   // 비어 있는지 여부
sig.toDataURL('image/png', 1)   // 비동기 내보내기 → bind:export가 url 수신
```

## 보조선

`guideline`로 기준 점선을 활성화합니다(캔버스 중앙보다 아래 2/3 지점, 중국어 서명 관행에
맞춤):

```xml
<lh-signature guideline />
```

## 사용자 정의 펜 색 / 선 너비 / 배경색

canvas는 `var(--lh-*)` 토큰을 소비할 수 없어, 전달하지 않으면 share styles 토큰과
동일한 원본의 리터럴 색상표(펜 색 `#1D2129`, 배경 `#FFFFFF`)로 폴백합니다:

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## 높이

`height`은 캔버스 높이 px입니다(기본 200, 잘못된 값은 200으로 폴백):

```xml
<lh-signature height="{{ 120 }}" />
```

## 지우개

`eraser`로 지우기 모드를 활성화합니다: 이후 획은 `destination-out` 합성으로 경로 아래의
기존 필적을 지웁니다(undo / 다시 그리기는 합성 모드로 재생):

```xml
<lh-signature eraser />
```

## 비활성화

`disabled`는 그리기를 비활성화합니다(`--disabled` 수정자 결합, 터치 미응답):

```xml
<lh-signature disabled />
```

## 이벤트

| 이벤트 | 설명 | detail |
| --- | --- | --- |
| `start` | 필적 시작(touchstart) | `{ point: { x, y } }`(캔버스 좌표) |
| `signing` | 그리는 중(touchmove) | `{ point: { x, y } }` |
| `end` | 필적 끝(touchend) | `{ point: { x, y } }`(가장 최근 점) |
| `export` | `toDataURL` 내보내기 완료 | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## 메서드

| 메서드 | 설명 | 반환 |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | 임시 이미지 내보내기(비동기, 결과는 `export` 이벤트로 전달; type은 `image/png` / `image/jpeg` 지원) | `void` |
| `clear()` | 캔버스 지우기 | `void` |
| `undo()` | 마지막 획 실행 취소(빈 스냅샷은 no-op) | `void` |
| `isEmpty()` | 캔버스가 비어 있는지 여부 | `boolean` |

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| pen-color | 펜 색(전달하지 않으면 폴백 진한 색 `#1D2129`) | `string` | `''` |
| line-width | 선 너비(잘못된 값은 3으로 폴백) | `number \| null` | `3` |
| background-color | 배경색(전달하지 않으면 폴백 밝은 색 `#FFFFFF`) | `string` | `''` |
| disabled | 그리기 비활성화 | `boolean` | `false` |
| guideline | 보조 기준선 | `boolean` | `false` |
| height | 캔버스 높이 px(잘못된 값은 200으로 폴백) | `number \| null` | `200` |
| eraser | 지우개 모드 | `boolean` | `false` |

## 접근성

루트 노드 `aria-role="img"` + `aria-label="서명"`; 빈 상태 플레이스홀더
`lh-signature__placeholder`(필적이 없을 때 "서명하세요" 표시). 컴포넌트는 내부
상태를 사용하며 제어형 prop이 없습니다: 필적은 전적으로 터치로 구동됩니다.

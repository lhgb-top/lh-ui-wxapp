# Barcode 바코드

바코드 표시: 텍스트는 share core의 자체 인코더(CODE128 A/B/C 하위 집합 자동
최적 선택 + 가중합 mod 103 체크 디지트; EAN-13은 L/G/R 세 가지 인코딩과 체크
디지트 포함, **타사 의존성 없음**, 표준 데이터 자체 구현)를 통해 모듈 비트 배열로
인코딩된 후 canvas에 그려지며, 상품 라벨, 티켓, 스캔 시나리오에 사용됩니다.
순수 제어 방식, 이벤트 없음: 렌더링은 전적으로 `value`에 의해 구동됩니다.

> **플랫폼 차이(등록)**: 이 플랫폼은 **canvas 2d 형태**입니다 — 미니프로그램
> 템플릿은 SVG를 지원하지 않고(share barcode styles의 SVG 형태는 web 플랫폼용),
> 모듈 비트 배열은 share core의 `encodeBarcode`로 생성된 후
> `drawBarcodeToCanvas`를 통해 `<canvas type="2d">`에 직접 그려집니다
> (컨텍스트 획득 방식은 lh-qrcode와 동일: SelectorQuery `.node()` + dpr 백버퍼);
> 캔버스 너비 = 모듈 수 × 2px(정수 모듈 너비로 스트라이프 가장자리가 또렷하게
> 스캔 가능). **빈 상태 / 인코딩 실패 강등**: `value`가 비어 있거나 인코딩
> 실패(CODE128 ASCII 초과 / EAN13 체크 디지트 불일치) 시 컴포넌트 계층의
> `try/catch` 가드가 캔버스를 비우고 경고하며, 렌더링을 차단하지 않습니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value: <code>lh-ui</code>(CODE128이 A/B/C 하위 집합을 자동으로 최적 선택)</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐입니다)</p>

## 기본 사용법

`value`는 인코딩 콘텐츠입니다(CODE128은 ASCII 0-127을 지원, A/B/C 하위 집합을
자동으로 최적 선택):

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

`type="EAN13"`일 때 `value`는 12자리 또는 13자리 숫자입니다: 12자리는 체크
디지트를 자동으로 보충하고, 13자리는 체크 실패 시 오류를 던지지 않고 강등합니다
(빈 상태, 렌더링 차단 없음):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 판독 가능한 문자

`show-text`는 바코드 아래에 판독 가능한 텍스트를 렌더링합니다(EAN-13은 체크
디지트를 보충한 13자리 숫자, CODE128은 원문). 고정 폭 글꼴은 styles 토큰이
담당합니다:

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 바 높이와 여백

`height`는 바 높이 px(canvas 높이, 기본값 64)이고, `margin`은 좌우 정적
영역(quiet zone)의 모듈 수입니다(기본값 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 전경 / 배경색

`color`는 바 색상, `bg-color`는 바탕 색상입니다. canvas는 `var(--lh-*)`
토큰을 소비할 수 없어, 전달하지 않을 경우 share styles 토큰과 동일한 원본의
리터럴 색상 팔레트로 폴백합니다:

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## 빈 상태 / 인코딩 실패

`value`가 비어 있거나 인코딩 실패(CODE128에 한자 등 ASCII 초과 문자 포함 /
EAN13 체크 디지트 불일치) 시, 컴포넌트는 캔버스를 비우고 경고하며 오류를
던지지 않습니다:

```xml
<lh-barcode value="" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 콘텐츠(EAN13은 12자리 또는 13자리 숫자) | string | `''` |
| type | 인코딩 방식(`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | 바 높이 px(canvas 높이) | number | `64` |
| margin | 좌우 정적 영역 모듈 수 | number | `10` |
| color | 전경색(바 색상, 미전달 시 폴백 진한 색 `#1D2129`) | string | `''` |
| bg-color | 배경색(미전달 시 폴백 옅은 색 `#FFFFFF`) | string | `''` |
| show-text | 하단 판독 가능한 문자 | boolean | `false` |

## 접근성

루트 노드 `aria-role="img"` + `aria-label`로 접근 가능한 이름을 제공합니다
(문구 미전달 시 `value`로 폴백). 컴포넌트는 이벤트를 발생하지 않습니다.

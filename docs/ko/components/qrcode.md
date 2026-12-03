# Qrcode QR 코드

QR 코드 표시: 텍스트를 자체 개발 순수 JS 인코더(ISO/IEC 18004 전체
링크: UTF-8 바이트 모드 → Reed-Solomon 오류 정정 → 8가지 마스크 최적
선택 → 형식 / 버전 정보, 버전 1-40 전체 지원, **서드파티 의존성
제로**)로 모듈 행렬에 인코딩한 뒤 canvas에 그립니다. URL 공유, 티켓,
로그인 코드 등의 시나리오에 사용됩니다. 순수 제어형, 이벤트 없음:
렌더링은 전적으로 `value`가 구동합니다.

> **플랫폼 차이(등록)**: 이 엔드는 **canvas 2d 형태**입니다 — 미니
> 프로그램 템플릿은 SVG를 지원하지 않고(share qrcode styles의 SVG /
> img 형태는 web 엔드용), 모듈 행렬은 share core의 `encodeQrcode`가
> 생성한 뒤 `drawQrcodeToCanvas`가 `<canvas type="2d">`에 직접
> 그립니다(컨텍스트 획득 방식은 lh-chart / lh-circle-progress와 동일:
> SelectorQuery `.node()` + dpr 백 버퍼); wxml에서는 함수를 호출할 수
> 없어, 캔버스 크기 / 접근성 라벨은 logic 층
> `createLhQrcodeViewState`가 미리 계산한 뒤 템플릿으로 직접
> 전달됩니다. **빈 상태 / 용량 초과 강등**: 빈 `value`이거나 텍스트가
> v40-H 용량을 초과할 때(인코더가 오류를 던짐) 컴포넌트 층의
> `try/catch`가 지키며, 캔버스를 비우고(`clearRect`) 경고하지만
> 렌더링을 막지 않습니다.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value：<code>https://www.lhgb.top</code></div>
        <div>오류 정정 수준: M(기본값)</div>
        <div>버전: 자동(5바이트 → v1)</div>
        <div>여백 영역: 4모듈(spec 최솟값)</div>
        <div>인코더: 자체 개발 순수 JS, 서드파티 의존성 제로</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

`value`는 인코딩 텍스트입니다(UTF-8, 중국어 지원). 오류 정정 수준의
기본값은 `M`, 버전은 수용 가능한 최소를 자동으로 선택, 여백 영역의
기본값은 4모듈입니다:

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## 오류 정정 수준

`level`은 `L` / `M` / `Q` / `H` 중에서 선택할 수 있으며, 수준이 높을수록
오염에 강합니다(같은 콘텐츠에 대해 행렬이 더 조밀해짐):

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## 버전 고정

`version`은 1-40입니다(0 = 수용 가능한 최소 버전을 자동 선택). 버전을
고정하면 용량보다 작은 콘텐츠도 지정한 버전으로 렌더링됩니다:

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## 여백 영역

`margin`은 여백 영역의 모듈 수입니다(spec 최솟값 4, 기본값 4):

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## 전경 / 배경색

`color`는 모듈 색상, `bg-color`는 바탕색입니다. canvas는
`var(--lh-*)` 토큰을 사용할 수 없어, 미전달 시 share styles 토큰과
동일한 출처의 리터럴 색상 팔레트로 폴백합니다:

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## 크기

`size`는 캔버스 너비/높이 px입니다(기본값 120), 모듈 셀의 픽셀은 크기에
비례해 축소됩니다:

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## 빈 상태 / 용량 초과

빈 `value`이거나 텍스트가 v40-H 용량(약 1.2KB UTF-8)을 초과하면,
컴포넌트는 캔버스를 비우고 경고하되 오류를 던지지 않습니다:

```xml
<lh-qrcode value="" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 텍스트(UTF-8, 중국어 지원; 빈 문자열 = 빈 상태로 캔버스 비우기) | `string` | `''` |
| level | 오류 정정 수준(L / M / Q / H) | `string` | `'M'` |
| version | 버전 1-40(0 = 수용 가능한 최소를 자동 선택; 잘못된 값은 0으로 폴백) | `number \| null` | `0` |
| margin | 여백 영역 모듈 수(spec 최소 4; 잘못된 값은 4로 폴백) | `number \| null` | `4` |
| color | 전경색(모듈 색상, 미전달 시 진한 색 `#1D2129`로 폴백) | `string` | `''` |
| bg-color | 배경색(미전달 시 옅은 색 `#FFFFFF`로 폴백) | `string` | `''` |
| size | 캔버스 크기 px(canvas 너비/높이) | `number \| null` | `120` |
| label | 접근성 이름(미전달 시 value로 폴백) | `string` | `''` |

## 접근성

루트 노드는 `aria-role="img"` + `aria-label` 접근성 이름; `label`이
사용자 정의 이름을 제공합니다(예: "lh-ui 공식 사이트 QR 코드"),
미전달 시 `value`로 폴백합니다. 컴포넌트는 이벤트를 발생시키지 않습니다.

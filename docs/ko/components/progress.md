# Progress 진행률 표시줄

작업 진행률을 표시합니다: 선형 트랙 + 백분율 텍스트.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## 상태

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

`percentage`가 100에 도달하면 자동으로 `success`로 간주합니다.

## 사용자 정의 색상과 선 두께

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| percentage | 진행률 백분율(0-100, 자동 클램프) | number | `0` |
| type | 유형(`circle`은 엔드에서 `line`으로 강등) | string | `line` |
| status | 상태(`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | 진행률 표시줄 색상(문자열; 함수 형태는 엔드에서 미지원) | string | — |
| stroke-width | 선 두께(px) | number | `6` |
| width | circle 캔버스 너비(line 형태에서는 사용하지 않음) | number | `126` |
| show-text | 텍스트 표시 | boolean | `true` |

::: tip 플랫폼 내 강등
미니 프로그램 템플릿은 SVG를 지원하지 않아, `type="circle"`은 line
렌더링으로 강등됩니다(uniapp 미니 프로그램 엔드와 동일); 사용자 정의
텍스트 서식(`format`)과 함수 색상(`color`)은 데이터 바인딩으로 함수를
전달할 수 없어 지원하지 않습니다.
:::

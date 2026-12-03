# ColorPicker 색상 선택기

색상 선택: 채도 판 + 색상 / 투명도 슬라이더(터치 드래그로 실시간 제출) + 프리셋 색상판 +
hex/rgb 입력. 색상 변환 / 클래스명은 모두 share core 순수 함수
(`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb` 진짜 원본)를
거칩니다.

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## 투명도 / 프리셋 색상판

`show-alpha`로 투명도 슬라이더를 켭니다(체크무늬 바탕); `predefine`에 프리셋 색상 배열을
전달합니다(hex / rgb 문자열, share `parseColorString`이 파싱하며 잘못된 색상은 건너뜀):

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## 출력 형식

`format`은 `hex`(기본)과 `rgb`를 지원; 패널 내 입력은 2단계 제출(키보드 완료 키 /
포커스 아웃), 잘못된 입력은 현재 값으로 폴백:

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## 터치 드래그

채도 판 / 슬라이더는 uniapp MP 분기와 동일한 구조: touchstart에서 축을 기록하고 측정을 예약,
touchmove에서 `touches[0]`을 트랙 사각형 기준으로 환산하여 실시간 제출, touchend에서 세션을
정리합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 색상(hex / rgb 문자열, 빈 문자열은 미선택) | string | `''` |
| format | 출력 형식 `hex` / `rgb` | string | `hex` |
| show-alpha | 투명도 슬라이더 | boolean | `false` |
| predefine | 프리셋 색상판(hex / rgb 문자열 배열) | array | `[]` |
| size | 크기 `small` / `medium` / `large` | string | `medium` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 비울 수 있음 | boolean | `false` |
| placeholder | 미선택 시 자리 표시 문구 | string | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:model-value | 색상 변경(드래그 실시간 / 입력과 색상 제출 시) | `{ value }` |
| change | 색상 변경 | `{ value }` |
| clear | 비우기 | — |
| visible-change | 패널 표시/숨김 | `{ visible }` |

## 플랫폼 내 강등

- 채도 판 배경은 현재 색상의 hsl 단색(uniapp MP 분기와 동일; '가로 흰색 → 순색,
  세로 투명 → 검정' 이중 그라데이션 규칙은 share styles에 없으므로 이 플랫폼에서
  임의로 보충하지 않고 share 측에서 통일 보충 예정)
- 키보드 미세 조정(APG slider pattern)은 도입하지 않음: MP에 키보드 이벤트가 없어
  드래그 / 색상 / 입력을 기준으로 함
- aria 속성은 도입하지 않음(MP에는 접근성 속성 채널이 없음)

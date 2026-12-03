# Chart 차트

경량 차트 컴포넌트: 라인 / 영역 / 막대 / 파이 / 도넛 다섯 형태가 하나로 통합되었고, canvas 2d로 직접 렌더링하여 서드파티 차트 라이브러리 의존이 없습니다. 눈금 계산, 기하학, 히트 테스트는 share의 프레임워크 독립 순수 함수 기반(`core/chart`)을 거치며, 동일한 기하 결과는 향후 web 환경에서 SVG로 직접 렌더링할 수 있습니다.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

`type`으로 차트 형태를 전환하고, `data`는 `{ labels, series }` 구조(uCharts 동일 형태)입니다:

```xml
<!-- 라인 -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- 막대(stack 누적) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- 영역 -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- 파이 -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- 도넛(또는 pie + inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['월요일', '화요일', '수요일', '목요일'],
      series: [
        { name: '방문수', data: [120, 200, 150, 80] },
        { name: '주문수', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['青花瓷', '松花绿', '藤黄', '朱砂'],
      series: [{ name: '공예 비율', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## 라인 스무딩

`smooth`는 단조 삼차 베지어를 사용합니다(Fritsch–Carlson, 단조 데이터에서 오버슛 없음):

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## 누적

`stack`은 막대 / 영역을 카테고리별로 누적합니다(음수는 0으로 계산되어 누적에 포함되며, 양수/음수 대비가 필요하면 그룹 형태를 사용하세요):

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## 도넛

`type="donut"`(내반경 기본 0.6)이거나, `type="pie"`에 `inner-radius`(0-1 비율)를 지정하세요:

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## 인터랙션

- **터치 tooltip**: 차트를 터치 / 드래그하여 데이터 포인트에 히트하면 WXSS 오버레이 툴팁이 표시됩니다. 막대는
  단일 시리즈 값을 표시하고, 라인은 카테고리별로 모든 시리즈를 표시하며(십자선 기준), 파이는 섹터 값과
  비율을 표시합니다. 손을 뗄 때 `select` 이벤트가 발생합니다(`detail: { label, seriesName, value, x, y }`).
- **범례**: 범례 항목을 탭하면 시리즈(막대 / 라인) 또는 섹터(파이) 표시가 전환되며 자동으로 다시 그려집니다.
- **등장 애니메이션**: `animated`로 막대 성장 / 라인 그리기 / 섹터 스캔을 제어합니다(canvas
  requestAnimationFrame, 450ms).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## 빈 데이터 상태

시리즈가 없거나 데이터가 모두 비어 있을 때 자리 표시 문구를 렌더링합니다(`empty-text` 기본값「데이터 없음」):

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="통계 데이터 없음"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 차트 형태(`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | 데이터(`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | 캔버스 높이(px, 너비는 컨테이너를 따름) | number | `320` |
| animated | 등장 애니메이션 | boolean | `true` |
| show-legend | 범례 표시(탭하여 표시 전환 가능) | boolean | `true` |
| show-tooltip | 터치 툴팁 레이어 | boolean | `true` |
| smooth | line 라인 스무딩 | boolean | `false` |
| stack | bar / area 누적 형태 | boolean | `false` |
| inner-radius | pie 내반경 비율(0은 솔리드 / 0.6은 도넛; donut 기본 0.6, 이 속성과는 작은 쪽을 따름) | number | `0` |
| empty-text | 빈 데이터 상태 문구 | string | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 터치가 데이터 포인트에 히트하고 손을 뗄 때 발생 | `{ label, seriesName, value, x, y }` |

::: tip 플랫폼 내 강등
- 미니 프로그램 템플릿은 SVG를 지원하지 않습니다: share의 chart 스타일 소스는 web SVG 형태를
  대상으로 하며, 이 플랫폼은 `<canvas type="2d">` + Path2D로 동일한 기하 결과를 소비합니다(크로스 플랫폼 동일 형태).
- canvas는 CSS 변수를 직접 읽을 수 없습니다: 테마 색상(라이트 / 다크 / 프리셋)은 숨겨진 탐지 뷰의
  computedStyle으로 구체적인 색상으로 파싱되며, 파싱 실패 시 동일 출처 색상판으로 폴백합니다.
- `--lh-chart-bar-radius` 막대 모서리 둥림 토큰은 v1부터 canvas 그리기에 참여하지 않습니다(막대는 직각).
- Skyline 렌더링 엔진에서 canvas 2d 지원도는 실기기 회귀가 필요합니다. WebView 모드 사용을 권장합니다.
:::

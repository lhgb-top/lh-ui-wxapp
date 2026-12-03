# Grid 그리드

24열 그리드제 CSS Grid: `lh-row` 컨테이너 + `lh-col` 열.

> 플랫폼 내 차이: 반응형 브레이크포인트(xs~xl)는 개방하지 않습니다 — 미니 프로그램에는
> matchMedia가 없고(uniapp 끝 단 MP도 마찬가지로 xs로 고정 강등), `gutter` 열 간격은
> 보류됩니다(uniapp 끝 단은 provide/inject로 전달하나 미니 프로그램에는 그 메커니즘이 없습니다).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## 분할 오프셋과 정렬

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| justify | 주축 정렬(start / center / end / space-between / space-around) | string | `start` |
| align | 교차축 정렬(top / middle / bottom) | string | `top` |
| wrap | 줄 바꿈 여부 | boolean | `true` |

## Col Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| span | 차지하는 열 수(24 그리드제, 0 = 열을 차지하지 않고 위치만) | number | `24` |
| offset | 왼쪽 오프셋 열 수 | number | `0` |
| push | 오른쪽으로 평행 이동하는 열 수 | number | `0` |
| pull | 왼쪽으로 평행 이동하는 열 수 | number | `0` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | row는 그리드 컨테이너 내용, col은 분할 열 내용(두 컴포넌트 모두 기본 슬롯) |

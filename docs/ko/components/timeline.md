# Timeline 타임라인

시간 흐름 정보를 세로로 표시: 각 노드는 점, 타임스탬프, 콘텐츠로 구성됩니다.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">버전 0.1.0 출시</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">M-w6 데이터 표시 일괄 제공</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">버전 0.1.0 출시</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">M-w6 데이터 표시 일괄 제공</lh-timeline-item>
</lh-timeline>
```

## 시맨틱 타입과 빈 노드

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">메인 흐름 시작</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">검증 통과</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">속도 제한 경고</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">롤백 완료</lh-timeline-item>
</lh-timeline>
```

## 교대 모드

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="왼쪽">첫 번째 항목은 왼쪽</lh-timeline-item>
  <lh-timeline-item timestamp="오른쪽">두 번째 항목은 오른쪽</lh-timeline-item>
</lh-timeline>
```

교대 배치 측은 컨테이너가 relations로 자동 계산(홀수 순번은 오른쪽)하고,
마지막 항목은 축선을 자동으로 제거합니다.

## Timeline.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| mode | 레이아웃 모드(`left` / `alternate`) | string | `left` |

## Timeline-item.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| timestamp | 타임스탬프 문구 | string | — |
| type | 노드 시맨틱 타입(`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | 빈 노드 | boolean | `false` |

## Timeline-item.slots

| 슬롯 | 설명 |
| --- | --- |
| default | 노드 콘텐츠 |
| dot | 커스텀 점 콘텐츠 |

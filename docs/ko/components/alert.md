# Alert 경고

정적인 경고 정보 표시: 의미 아이콘, 제목, 설명과 선택적 닫기 작업.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">정보 알림</div>
        <div class="lh-alert__description">이것은 info 유형의 경고입니다.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">성공 알림</div>
        <div class="lh-alert__description">작업이 성공적으로 완료되었습니다.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-alert type="info" title="정보 알림" description="이것은 info 유형의 경고입니다."></lh-alert>
<lh-alert type="success" title="성공 알림"></lh-alert>
<lh-alert type="warning" title="경고 알림"></lh-alert>
<lh-alert type="danger" title="오류 알림"></lh-alert>
```

## 아이콘과 아웃라인 스타일

```xml
<lh-alert type="info" show-icon title="아이콘 표시"></lh-alert>
<lh-alert type="success" show-icon plain title="아웃라인 + 아이콘"></lh-alert>
```

## 닫기 가능

```xml
<lh-alert type="warning" closable title="닫을 수 있는 경고" bind:close="onAlertClose"></lh-alert>
```

닫기 노드를 탭하면 컴포넌트가 내장된 숨김 처리를 하고 `close` 이벤트를 발생시킵니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 의미 유형(`info` / `success` / `warning` / `danger`) | string | `info` |
| title | 제목(존재할 때 `--with-title` 추가) | string | — |
| closable | 닫기 가능(닫기 노드 렌더링) | boolean | `false` |
| show-icon | 의미 아이콘 표시 | boolean | `false` |
| plain | 아웃라인 스타일 | boolean | `false` |
| close-label | 닫기 노드의 접근성 문구 | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 설명 콘텐츠 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| close | 닫기 노드 탭 시 발생(컴포넌트가 동시에 내장 숨김 처리) | — |

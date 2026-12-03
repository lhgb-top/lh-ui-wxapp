# Popconfirm 확인 풍선

요소를 탭하면 확인 풍선을 띄워, 중간 정도 위험도의 즉시 확인 작업을
담당합니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">이 기록을 삭제하시겠습니까?</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-popconfirm
  title="이 기록을 삭제하시겠습니까?"
  confirm-text="삭제"
  cancel-text="다시 생각해 보기"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">삭제</lh-button>
</lh-popconfirm>
```

오버레이는 root-portal + 2프레임 비동기 측정으로 동작합니다(share
computePosition 방위 전환), 페이지 내 투명 마스크가 바깥쪽 탭 닫기를
처리합니다(**마스크 닫기는 cancel을 발생시키지 않습니다**).

## 의미 유형

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 확인 내용 | string | — |
| type | 의미 유형(`info` / `warning` / `danger`) | string | `warning` |
| placement | 팝업 방위(share 12방위) | string | `top` |
| trigger | 트리거 방식(hover / focus는 엔드에서 탭으로 강등) | string | `click` |
| visible | 표시 여부(제어형) | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| show-icon | 의미 아이콘 표시 | boolean | `true` |
| confirm-text | 확인 버튼 문구 | string | `确定` |
| cancel-text | 취소 버튼 문구 | string | `取消` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 트리거 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:visible | 표시 / 숨김 변화 | `{ value }` |
| confirm | 확인 탭 | — |
| cancel | 취소 탭(마스크 닫기에서는 발생하지 않음) | — |
| show / hide | 표시 / 숨김 | — |

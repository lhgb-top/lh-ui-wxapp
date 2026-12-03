# RadioGroup 라디오 그룹

단일 선택 그룹 컨테이너: 그룹 내에서 현재 선택값을 유지합니다(제어형
`model-value`), 자식 항목의 탭은 위챗 원시 relations를 통해 그룹에
toggle로 보고되고, 그룹이 선택 상태 / 그룹 수준 비활성화 / 그룹 수준
크기를 일괄적으로 내려 보냅니다. 그룹 라벨을 작성하지 않을 때
`lh-radio`의 "page 층 model-value 투과 전달" 사용법은 완전히 그대로입니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">水墨(현재 선택됨)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">그룹 수준 비활성화 항목</span>
    </label>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<view class="demo-note">현재 값：{{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="水墨" value="ink"></lh-radio>
  <lh-radio label="丹青" value="danqing"></lh-radio>
  <lh-radio label="사의화(비활성화)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 선택값(제어형) | `unknown` | `undefined` |
| disabled | 그룹 수준 비활성화(자식 항목에 누적) | `boolean` | `false` |
| size | 그룹 수준 크기(`small` / `medium` / `large`) | `string` | `'medium'` |
| name | 원시 폼 이름(계약 자리) | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 선택값 변화(같은 항목을 반복해서 탭해도 발생하지 않음) | `{ value }` |

## 접근성

- 그룹 껍데기는 `aria-role="radiogroup"`; 선택 표시는 `.lh-radio__box::after` 가상 요소가 그립니다

## relations 프로토콜(엔드 내 구현 등록)

lh-checkbox-group과 동일한 구조: 그룹은 descendant를 선언하고 자식
항목은 ancestor를 선언하며, 자식 항목의 attached에서 역조회로 초기
상태를 가져오고 그룹의 linked가 내려 보냅니다(멱등); 선택 판정 원본은
share core입니다(`isRadioChecked`, Object.is 비교).

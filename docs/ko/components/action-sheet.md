# ActionSheet 액션 시트

하단 모서리 둥근 카드 메뉴: `items` 목록(인접한 동일 `group`끼리 한 그룹으로 묶음, 비활성화, 위험 색상, 2단계 설명) + 상단 제목(선택) + 취소 버튼(빈 문자열 명시 시 숨김). 표시/숨김은 제어 방식(`model-value`, dialog와 동일한 기준)이며, 오버레이는 이 플랫폼의 overlay 체계를 따릅니다(전면 반투명, `catchtouchmove` 스크롤 잠금은 dialog와 동일).

> **플랫폼 차이(등록)**: 오버레이 `.lh-action-sheet__overlay`는 빌드 시 인라인 패치입니다(share styles는 패널 본체만 그리며, 오버레이는 각 플랫폼의 overlay 체계가 담당); 등장/퇴장 트랜지션은 `--visible` 수정자 클래스의 transform이 담당(share styles 원본); `cancel-text` 기본값은 share locales를 따릅니다(`actionSheet.cancel`, 미충족 시 '취소'로 폴백).

<div class="sim-frame">
  <!-- overlay 클래스는 fixed 위치 지정이나, 시뮬레이터 내에서는 부분 absolute 위치 지정으로 강등됨 -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">작업 선택</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">사진 촬영</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">앨범에서 선택</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">삭제</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">취소</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

`model-value`로 표시/숨김을 제어합니다; 항목 선택 시 `select` + `update:model-value`를,
취소 버튼은 `cancel` + `update:model-value`를, 오버레이 탭
(`close-on-click-mask`가 게이트)은 `update:model-value`를 발생시킵니다:

```xml
<lh-button type="primary" bind:click="open">액션 시트 열기</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="작업 선택"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '사진 촬영' },
      { name: '앨범에서 선택' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('선택', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('취소')
  },
})
```

## 그룹화와 비활성화

인접한 동일 `group`의 항목을 1차 그룹으로 묶고(그룹 사이에 구분선), 그룹을 가로지르는
연속 `index`는 0부터 증가합니다; `disabled` 항목은 회색 표시되어 응답하지 않습니다;
`color: 'danger'`는 위험 색상을 따릅니다:

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '이미지 저장', group: '작업' },
    { name: '공유', group: '작업' },
    { name: '삭제', group: '작업', color: 'danger' },
    { name: '탭 불가', disabled: true },
  ]}}"
/>
```

## 2단계 설명과 커스텀 색상

`subname`은 둘째 줄 회색 텍스트입니다; `color`에 리터럴 색상값을 전달하면 인라인으로
문구 노드에 적용됩니다(`'danger'`는 수정자 클래스를 따릅니다):

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '저장', subname: '기기 앨범에 저장' },
    { name: '상단 고정', color: '#B87800' },
  ]}}"
/>
```

## 취소 버튼

`cancel-text`의 기본 렌더링은 '취소'(locales 폴백)이며, 빈 문자열을 명시하면 숨깁니다:

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="종료" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 표시/숨김(제어 방식) | boolean | `false` |
| items | 액션 항목 목록(아래 표 참조) | array | `[]` |
| title | 상단 제목 | string | `''` |
| cancel-text | 취소 버튼 문구(빈 문자열이면 숨김, 기본은 locales 폴백 '취소') | string | — |
| close-on-click-mask | 오버레이 탭 시 닫기 | boolean | `true` |
| safe-area-inset-bottom | 하단 안전 영역 여백 | boolean | `true` |

### items 항목

| 필드 | 설명 | 타입 |
| --- | --- | --- |
| name | 표시 이름 | string |
| subname | 2단계 설명(둘째 줄 회색 텍스트) | string |
| disabled | 이 항목 비활성화(회색 표시, 탭 불가) | boolean |
| color | 텍스트 색상(`'danger'` 위험 색상 규약, 또는 리터럴 색상값) | string |
| group | 그룹 key(동일 key의 인접 항목끼리 한 그룹으로 묶음) | string |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 액션 항목 선택(비활성화 항목은 발생하지 않음) | `{ index, item }` |
| cancel | 취소 버튼 탭 | — |
| update:model-value | 표시/숨김 변화(제어 채널: 선택 / 취소 / 오버레이 닫기) | `{ value }` |

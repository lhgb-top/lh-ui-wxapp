# Link 링크

텍스트 링크: 의미 색상 + 밑줄 형태는 share core 순수 함수(`getLinkClassNames`
원본)를 따릅니다. 엔드에는 `href` 내비게이션 의미가 없으며, 클릭은
일괄적으로 `bind:click`으로 비즈니스 로직에 전달됩니다.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">기본 링크</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">주요</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">성공</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">경고</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">위험</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">정보</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">항상 밑줄</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">비활성화</span></span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-link bind:click="onClick">상세 보기</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: '링크 클릭(비즈니스 로직에서 처리)', icon: 'none' })
  },
})
```

## 의미 유형

```xml
<lh-link type="primary" bind:click="onClick">주요</lh-link>
<lh-link type="success" bind:click="onClick">성공</lh-link>
<lh-link type="warning" bind:click="onClick">경고</lh-link>
<lh-link type="danger" bind:click="onClick">위험</lh-link>
<lh-link type="info" bind:click="onClick">정보</lh-link>
```

## 밑줄 형태

```xml
<lh-link type="primary" underline="always">항상 밑줄</lh-link>
<lh-link type="primary" underline="none">밑줄 없음</lh-link>
<lh-link type="primary" underline="hover">기본(엔드에는 호버 없음)</lh-link>
```

## 비활성화

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">비활성화 링크</lh-link>
```

비활성화 상태에서는 `bind:click`이 발생하지 않습니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 의미 유형 `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | 밑줄 형태 `always` / `hover` / `none` | string | `hover` |
| disabled | 비활성화 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| bind:click | 클릭(비활성화 상태에서는 발생하지 않음) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 링크 문구 |
| prefix | 앞쪽 아이콘 자리 |
| suffix | 뒤쪽 아이콘 자리 |

## 플랫폼 내 강등

- `href` / `target`은 연결하지 않습니다: MP에는 a 태그에 해당하는 내비게이션
  의미가 없어, 클릭은 일괄적으로 `bind:click` 이벤트로 비즈니스 로직에
  전달됩니다(uniapp MP 방침과 동일)
- hover 밑줄 형태는 엔드에서 적용되지 않습니다(호버 의미 없음): 기본 hover
  형태는 밑줄 없이 렌더링되며, `always` / `none` 수정자 클래스는 빌드 시
  패치를 통해 `.lh-link__text` 텍스트 노드로 적용됩니다(view에는 텍스트
  장식 렌더링 역량이 없음)
- aria 속성은 연결하지 않습니다(MP에는 접근성 속성 채널이 없음)

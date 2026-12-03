# Watermark 워터마크

워터마크: 보호되는 콘텐츠 위를 덮는 타일 레이어(`pointer-events:none` +
선택 방지). 텍스트와 이미지 두 가지 모드.

> **플랫폼 차이(등록)**: 본 플랫폼은 **CSS 그리드 타일** 형태로 통일(uniapp
> 방침과 동일, canvas tile 없음) — view 그리드 셀 + transform rotate로
> 타일을 배치하고, 타일 위치 환산은 share core의 `layoutWatermarkCells`
> 순수 함수를 거치며, 컨테이너 크기는 createSelectorQuery의 컴포넌트
> 스코프로 측정; web 3단말은 canvas dataURL 배경 타일.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">보호되는 콘텐츠</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui 패밀리</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">lh-ui 패밀리</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-watermark content="lh-ui 패밀리" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>보호되는 콘텐츠: 워터마크가 이 영역 위에 겹쳐지지만 상호작용을 차단하지 않습니다.</text>
  </view>
</lh-watermark>
```

## 이미지 워터마크와 전체 화면

`image`가 `content`보다 우선; `fullscreen`이 뷰포트를 덮음(fixed 배치):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 워터마크 텍스트(여러 줄은 `\n`으로 구분); image 미전달 시 적용 | `string` | `''` |
| image | 워터마크 이미지 주소; 전달 시 content보다 우선 | `string` | `''` |
| opacity | 전체 불투명도(0-1) | `number` | `0.15` |
| rotate | 타일 회전 각도 | `number` | `-22` |
| gap-x | 가로 간격 px | `number` | `100` |
| gap-y | 세로 간격 px(미전달 시 gap-x 사용) | `number` | — |
| font-size | 텍스트 글자 크기 px(미전달 시 watermark.fontSize 토큰 사용) | `number` | — |
| font-color | 텍스트 색상(미전달 시 color.text.primary 토큰 사용) | `string` | — |
| z-index | 워터마크 레이어 층위(미전달 시 zIndex.normal 사용) | `number` | — |
| fullscreen | true면 전체 화면 덮음; false면 가장 가까운 positioned 부모에 절대 배치 | `boolean` | `false` |
| disabled | 워터마크 끄기(워터마크 레이어 미렌더링) | `boolean` | `false` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 보호되는 콘텐츠(워터마크가 그 위에 겹쳐짐) |

## 접근성

워터마크 레이어는 `aria-hidden="true"`; 루트 노드는 `aria-role="region"` +
`aria-label`.

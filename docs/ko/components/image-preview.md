# ImagePreview 이미지 미리보기

이미지 미리보기: 전체 화면으로 이미지 목록을 살펴보며, 원본 확대/축소와
슬라이드를 지원합니다. 트리거는 default slot이 감싸고 탭하면 열립니다.
`selectComponent`로 `open(index)` / `close()`를 호출하는 명령형 제어도 가능합니다.

> **플랫폼 차이(등록)**: 이 끝 단은 **`wx.previewImage` 원본 API 얇은 셸로 강등**됩니다 —
> web 3개 끝 단이 자체 그리는(portal + 제스처 + 자체 swiper) 형태는 이 끝 단에
> 제공되지 않으며, 원본 미리보기는 확대 / 슬라이드 / 핀치 능력을 무료로 얻습니다.
> 컴포넌트 자체는 **마스크 / swiper / 제스처 층을 렌더링하지 않으며**, 루트 뷰는
> 트리거를 감싸는 층(default slot)일 뿐입니다. 인덱스 환산(loop 되감기 /
> 경계 클램프), 개폐 판정, 인덱스 문구, 접근성 라벨은 모두 share
> core/image-preview 순수 함수를 소비합니다. `swipe-duration` /
> `close-on-press-overlay` / `show-close` / `min-zoom` / `max-zoom`은
> **API면 정렬용 자리표시자**이며 `wx.previewImage`에 대응하는 능력이 없어
> **이 끝 단에서는 적용되지 않습니다**. `close()`에는 원본 닫기 API가 없습니다:
> `model-value = -1`로 설정하고 `close` 이벤트를 트리거합니다.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 / 실기기 wx.previewImage를 기준으로 합니다(위 그림은 구조 예시일 뿐)</p>

## 기본 사용법

`images`는 이미지 주소 목록이고, `model-value`는 현재 인덱스입니다(`-1` = 닫힘,
제어형). default slot이 트리거를 감싸며, 탭하면 현재 인덱스부터 엽니다:

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## 메서드 호출

`selectComponent`로 `open(index)` / `close()`를 호출합니다:

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">두 번째 이미지 열기</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index를 생략하면 0
}
```

`open(index)`의 인덱스는 share `resolveImagePreviewIndex`로 정규화됩니다:
`loop=true`(기본값)일 때 범위를 벗어나거나 음수이면 총수로 나머지 연산하여
되감고, 그렇지 않으면 첫 / 마지막 장으로 클램프됩니다.

## 이벤트

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | `open()`이 성공적으로 연 뒤에 트리거(원본 미리보기 전환은 콜백이 없으며, 제어형 되돌아 쓰기는 사용자가 처리) | `{ index: number }` |
| close | `close()`가 트리거(`wx.previewImage`에는 원본 닫기 콜백 없음) | `{}` |
| update:model-value | `open()` / `close()`가 modelValue를 되돌아 쓸 때 트리거(dialog / drawer 방식과 정렬) | `{ value: number }` |

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| images | 이미지 주소 목록(빈 배열이면 `open()` 가드가 열지 않음) | `string[]` | `[]` |
| model-value | 현재 인덱스(제어형, `-1` = 닫힘) | `number \| null` | `-1` |
| loop | 순환 페이지 넘기기(`open(index)`의 인덱스 정규화에 작용) | `boolean` | `true` |
| show-index | 인덱스 표시(이 끝 단은 자체 그린 표시기를 렌더링하지 않고 `indexText` 뷰 필드만 산출) | `boolean` | `true` |
| swipe-duration | 슬라이드 애니메이션 시간 ms(**API면 정렬 자리표시자, 적용되지 않음**) | `number \| null` | `300` |
| close-on-press-overlay | 마스크 클릭 시 닫기(**API면 정렬 자리표시자, 적용되지 않음**) | `boolean` | `true` |
| show-close | 닫기 버튼 표시(**API면 정렬 자리표시자, 적용되지 않음**) | `boolean` | `true` |
| min-zoom | 핀치 줌 하한(**API면 정렬 자리표시자, 원본 미리보기가 줌을 자체 관리하여 적용되지 않음**) | `number \| null` | `1` |
| max-zoom | 핀치 줌 상한(**API면 정렬 자리표시자, 원본 미리보기가 줌을 자체 관리하여 적용되지 않음**) | `number \| null` | `3` |

## 메서드

| 메서드 | 설명 | 매개변수 |
| --- | --- | --- |
| open | 원본 미리보기 열기(index를 생략하면 0, loop 정규화, 빈 목록이면 가드 경고하고 열지 않음) | `(index?: number)` |
| close | 닫기(원본 닫기 API 없음: modelValue = -1로 설정하고 close 이벤트를 트리거) | — |

## 접근성

루트 뷰 `aria-role="button"` + `aria-label`(커스텀 라벨을 전달하지 않았을 때
폴백「图片预览 第 i / N 张」). 열린 상태는 share `getImagePreviewClassNames`가
산출한 `lh-image-preview--visible` 수식어입니다(이 끝 단 템플릿은 마스크를
렌더링하지 않으며, 클래스명은 개폐 상태 뷰 필드로만 사용자가 식별할 수 있게
제공됩니다).

# Skeleton 스켈레톤

데이터가 준비되기 전에 플레이스홀더 도형(텍스트 줄 / 아바타 / 사용자 정의 블록)을
표시하고, 준비된 후 실제 콘텐츠로 전환합니다.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

`loading`이 `false`일 때 기본 슬롯(실제 콘텐츠)을 렌더링합니다:

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>실제 콘텐츠</view>
</lh-skeleton>
```

## 아바타 플레이스홀더와 애니메이션

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## 독립 플레이스홀더 블록

`lh-skeleton-item`는 컨테이너에서 벗어나 필요에 따라 조립할 수 있습니다
(너비/높이는 직접 인라인 지정):

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 스켈레톤 표시 여부(false이면 기본 슬롯 렌더링) | boolean | `true` |
| rows | 텍스트 줄 수(마지막 줄은 자동으로 60%로 단축) | number | `3` |
| avatar | 아바타 플레이스홀더 표시 | boolean | `false` |
| animated | shimmer 애니메이션 활성화 | boolean | `true` |

## Skeleton-item.props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| variant | 플레이스홀더 블록 모양(`text` / `rect` / `circle`) | string | `text` |
| animated | shimmer 애니메이션 활성화 | boolean | `true` |

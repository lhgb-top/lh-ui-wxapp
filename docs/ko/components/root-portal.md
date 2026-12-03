# RootPortal 포털

팝업 콘텐츠 컨테이너: 팝업 레이어를 페이지 노드 트리에서 벗어나 렌더링하여, 미니 프로그램
컴포넌트 트리 내 fixed 층위가 부모의 `overflow` / `z-index`에 의해 잘리는 문제를
해결합니다.

> select / cascader / date-picker / time-picker / popover / popconfirm /
> drawer 등 팝업 컴포넌트는 이미 내부적으로 이 컴포넌트를 사용하므로, 일반적으로 직접
> 도입할 필요가 없습니다. 사용자 정의 팝업을 만들 때만 필요합니다.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">페이지 트리에서 벗어난 팝업</div>
      <div style="font-size: 12px; color: #909399;">컨테이너는 포인터가 통과하며, 콘텐츠는 다시 상호작용됩니다</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">팝업 콘텐츠</view>
</lh-root-portal>
```

컨테이너는 `position: fixed` 전체 화면 + `pointer-events: none`(클릭이 페이지로 통과)으로
고정되며, 팝업 콘텐츠는 자신의 노드에서 `pointer-events: auto`를 복원해야 상호작용할 수
있습니다.

## 컨테이너 메커니즘

- 기본 라이브러리 **≥ 2.25.2**: 위챗 네이티브 `<root-portal>`을 사용하며, 콘텐츠가 실제로
  페이지 노드 트리에서 벗어납니다.
- 낮은 버전의 기본 라이브러리: 페이지 내 fixed view로 강등(페이지 트리에서 벗어나지 않고,
  층위는 z-index로 보장).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| z-index | 층위; 전달하지 않거나 ≤ 0이면 overlay 모듈이 2000부터 증가하며 할당 | number | `0` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 팝업 콘텐츠(위치 지정과 `pointer-events: auto`는 직접 처리) |

## 플랫폼 내 강등

- 기본 라이브러리 < 2.25.2에는 네이티브 `<root-portal>`이 없습니다: 콘텐츠가 페이지 트리를
  벗어나지 않으며, 조상 노드에 `overflow: hidden` / `transform`이 있으면 팝업이 여전히
  잘릴 수 있습니다.
- 이벤트 없음, 스타일 원본 없음(share에는 root-portal 스타일이 없으며, wxss는 build-styles의
  COMPONENT_WXSS_PATCHES로 주입됩니다, AGENTS.md 레드라인 2 예외 등록 참고).

# MenuItemGroup 메뉴 그룹

메뉴 그룹 컨테이너(순수 표시형): 그룹 제목 + 그룹 내 메뉴 항목 목록으로,
`lh-menu`와 함께 사용합니다; 제목은 `title` 속성이나 `title` 슬롯으로
지정할 수 있습니다.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">주제</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">水墨</div>
    <div style="padding: 8px 16px;">丹青</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">기법</div>
    <div style="padding: 8px 16px;">공필</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="주제">
    <lh-menu-item index="ink">水墨</lh-menu-item>
    <lh-menu-item index="danqing">丹青</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">슬롯 제목</view>
    <lh-menu-item index="gongbi">공필</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 그룹 제목(title 슬롯으로도 가능) | `string` | `''` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 그룹 내 메뉴 항목(lh-menu-item / lh-sub-menu) |
| title | 그룹 제목(title 속성을 덮어씀) |

## 접근성

- 목록 컨테이너는 `aria-role="group"`; 제목은 일반 텍스트 노드입니다

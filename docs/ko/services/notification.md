# Notification 알림

페이지 네 모서리에 떠 있는 전역 알림 리마인더입니다.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">저장되었습니다</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

페이지에 마운트 포인트 컴포넌트를 하나 배치하면 명령형 서비스를 사용할 수 있습니다:

```xml
<!-- 페이지 wxml에 하나만 배치 -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: '시스템 알림',
  content: '이것은 알림 메시지입니다',
  type: 'info',
})
// 조기 닫기
handle.close()
```

## 의미 편의 메서드

```ts
openLhNotification.success('저장되었습니다')
openLhNotification.info('정보 제목')
openLhNotification.warning('저장 공간이 곧 가득 찹니다')
openLhNotification.danger('동기화 실패')
// error는 type을 직접 전달해야 합니다(uniapp과 동일한 방침)
openLhNotification({ title: '오류', type: 'error' })
```

## 위치와 상주

```ts
openLhNotification({ title: '왼쪽 아래', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

네 모서리 위치: `top-right`(기본) / `top-left` / `bottom-right` / `bottom-left`.
`duration: 0`이면 자동 닫힘 없이 수동으로만 닫을 수 있습니다.

## 전역 설정

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | 설명 | Type | Default |
| --- | --- | --- | --- |
| title | 제목(필수) | string | — |
| content | 내용 | string | — |
| type | 의미 타입 | string | `info` |
| duration | 자동 닫힘 시간(0 = 자동 닫힘 없음) | number | 전역 설정(기본 `4500`) |
| position | 위치 | string | `top-right` |
| show-close | 닫기 버튼 표시 | boolean | `true` |
| onClick | 클릭 콜백(카드 클릭 시 콜백만 발생하고 닫지 않음) | function | — |
| onClose | 닫힘 콜백 | function | — |

::: tip 플랫폼 내 메커니즘
이 리포지터리의 message / loading 명령형 서비스와 동일: 모듈 수준 store + listener-set
pub-sub. 자동 닫힘 타이머는 host 인스턴스에 있고 분리 시 일괄 정리됩니다
(페이지 전환 후 setData와 콜백이 남는 것을 방지). host가 마운트되지 않은 경우
개발 중 경고를 출력합니다.
:::

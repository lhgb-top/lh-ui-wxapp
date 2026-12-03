# ConfigProvider 설정

미니 프로그램에는 provide/inject가 없어, 전역 설정은 **JS 모듈 싱글톤 + 이벤트 송출**을
사용합니다(share의 LhLocale 순수 이벤트 이미터 형태와 동일 출처).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" 래핑: .dark 클래스가 캐스케이드를 따라 다크 토큰을 전환합니다</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">주요 버튼</button>
    <button class="lh-button lh-button--default lh-button--medium">기본 버튼</button>
  </div>
  <div class="lh-tag lh-tag--primary">다크 모드의 태그</div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(오른쪽 위 테마 토글로 라이트 모드와 비교 가능)</p>

## JS 구성(권장)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // 전역 크기 폴백
      zIndex: 2000,        // 오버레이 층위 기준
      locale: 'zh-CN',     // 언어
      theme: 'cerblue',    // 테마 프리셋 이름
    })
  },
})
```

임의 위치에서 읽거나 변경을 구독:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('설정 변경', next)
})
```

## 뷰 래핑(다크 모드)

다크 토큰은 `.dark` 클래스 캐스케이드로 적용됩니다. 래핑 컴포넌트 한 층을 씌우면
전체 하위 트리의 라이트/다크를 전환할 수 있습니다:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| 메서드 / 속성 | 설명 |
| --- | --- |
| `setLhConfig(patch)` | 병합하여 설정을 업데이트하고 리스너에 통지 |
| `getLhConfig()` | 현재 설정 읽기(읽기 전용 뷰) |
| `onLhConfigChange(fn)` | 변경을 구독, 구독 취소 함수 반환 |

## ConfigProvider Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| mode | 테마 모드(light / dark) | string | `light` |
| locale | 언어(BCP-47, 예: `zh-CN` / `en-US`; 비어 있지 않을 때 config 싱글톤에 기록하고 share lhlocale과 연동, 문구가 이미 연결된 컴포넌트는 즉시 전환) | string | `''` |

언어 주입의 두 가지 동등한 형태:

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

문구가 이미 연결된 컴포넌트(table / date-picker / time-picker / transfer /
pagination)는 언어 변경 시 자동으로 다시 렌더링; 문구가 연결되지 않은 컴포넌트는
중국어 폴백을 유지합니다.

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 래핑할 페이지 콘텐츠(뷰 모드에서 다크 캐스케이드가 하위 트리에 적용) |

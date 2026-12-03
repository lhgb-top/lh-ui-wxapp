# 플랫폼 기능 및 검증

WeChat 미니프로그램 네이티브 런타임의 능력 경계, 컴포넌트 라이브러리의 적응 전략,
그리고 "단위 테스트 통과 ≠ 미니프로그램에서 사용 가능"을 보완하는 실제 검증 흐름입니다.

## 플랫폼 기능 매트릭스 (P0 컴포넌트별 결론)

| 컴포넌트 | 네이티브 구현 방식 | 저하 / 주의 |
| --- | --- | --- |
| button | 내장 `<button>` 태그 + 커스텀 스타일 | open-type WeChat 오픈 기능을 유지, 콜백은 `bind:opentypeevent`로 그대로 전달 |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 폰트 | `<svg>` 미지원. iconfont 파이프라인은 uniapp와 동일 소스 |
| input | 내장 `<input>` 태그(여러 줄은 미개방) | v-model은 `bind:input` + 제어되는 `value`에 대응. 플랫폼 속성 그대로 전달 |
| tag | 스타일 전용 `<view>` | 플랫폼 차이 없음 |
| checkbox / radio | 자체 그린 view(스타일 제어 가능, vue3와 시각적으로 일치) | group 의미는 컴포넌트 내 `triggerEvent`로 시뮬레이션 |
| switch | 자체 그린 view | 내장 `<switch>`는 스타일 통일이 어려워 사용하지 않음 |
| dialog | 페이지 수준 오버레이 + 커스텀 애니메이션, `catchtouchmove`로 스크롤 관통 차단 | ESC 닫기는 작동하지 않음(키보드 없음) |
| config-provider | JS 모듈 싱글턴 + 이벤트 송출 | provide/inject 없음 |
| message / loading | 마운트 포인트 컴포넌트 + 모듈 수준 store 푸시 | 페이지마다 host를 하나 배치. 미배치 시 개발 중 경고 |

M-w5 레이아웃·기본 컴포넌트의 적응 결론(인도 완료):

| 컴포넌트 | 네이티브 구현 방식 | 저하 / 주의 |
| --- | --- | --- |
| divider | 스타일 전용 `<view>` | 기본 슬롯의 텍스트는 감지할 수 없어 텍스트는 `text` prop을 사용 |
| space | `<view>` + gap 토큰 | 크기는 share 사전 설정 매핑을 따름 |
| row / col | CSS Grid(`grid-column` 인라인 배치) | 반응형 중단점은 미개방(matchMedia 없음). gutter는 보류 |
| layout 계열 | 순수 컨테이너 `<view>` | shared 격리는 lh-layout 정화 산물을 재사용. aside 너비는 인라인 |
| avatar | `<image mode>` | fit→mode 매핑. 실패 시 폴백 체인: 아이콘→텍스트 |
| badge | 스타일 전용 `<view>` | offset은 보류 |
| card | 스타일 전용 `<view>` | hover 의미 없음. shadow=hover는 always로 렌더링 |
| empty | `<view>` + iconfont | svg 일러스트 없이 iconfont로 폴백 |
| image | `<image mode>` + lazy-load | 미리보기는 `wx.previewImage`를 사용(자체 Viewer는 teleport 의존으로 미제공) |

## WXSS 화이트리스트

미니프로그램은 지원하지 않는 스타일을 조용히 버립니다(에러 없이 그냥 무효화).
컴포넌트 라이브러리는 두 가지 방어선을 둡니다:

1. **빌드 시점 정화**: `build:styles`가 share 스타일 소스를 기계적으로 적법한 WXSS로
   변환합니다([차이점](/guide/differences)의 스타일 목록 참조).
2. **산물 게이트**: `verify:wxss`가 모든 생성 산물(theme / iconfont / 컴포넌트 /
   서비스 host)을 스캔하여 와일드카드, 속성 선택자, `:not()`, `:nth-*`, 태그 단독 사용,
   `:hover`, `@media prefers-*`가 발견되면 빌드를 실패시킵니다. `prepublishOnly`
   하드 게이트입니다.

## 실제 검증(대체 불가)

단위 테스트 / typecheck / 게이트 통과는 JS 로직 계층과 산물의 적법성만 다룹니다.
**시각과 인터랙션은 반드시 실제 기기 흐름을 거쳐야 합니다**:

1. WeChat 개발자 도구로 `miniprogram/` 디렉터리 열기
2. 도구 메뉴 "npm 빌드"(이 리포지터리의 demo 미러는 `miniprogram_npm/`이 미리
   구성되어 있으며 빌드 후 일관된 형태로 덮어씌워집니다)
3. 컴파일하여 홈페이지를 미리 보고 각 컴포넌트의 demo 페이지를 점검
4. 중점: 라이트/다크 테마 전환(config-provider가 `.dark` 전이를 감쌈), 오버레이 마스크
   (dialog 스크롤 관통), 명령형 서비스(message / loading 마운트 포인트)

## 최소 Base Library 및 프로젝트 설정

- 컴포넌트 라이브러리는 기본 컴포넌트 API(`Component` / WXS / CSS 변수)만 사용하며
  상위 Base Library 의존이 없습니다. demo 프로젝트는 `lazyCodeLoading: requiredComponents`를
  활성화하여 온디맨드로 주입합니다.
- 사용 측 프로젝트는 **npm 빌드**와 **CSS 변수**를 지원해야 합니다
  (**Base Library ≥ 3.5.0**, [설치](/guide/installation)와 일치).

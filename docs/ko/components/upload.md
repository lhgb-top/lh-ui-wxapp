# Upload 업로드

파일 업로드: 트리거 영역을 탭하면 네이티브 선택을 엽니다(`wx.chooseMedia`
존재성 수문, 구형 기저 라이브러리는 `chooseImage` / `chooseVideo`로 폴백),
파일 목록은 직접 그립니다(이름 / 크기 / 진행률 표시줄 / 상태 / 제거).
accept 정규화, 크기 / 수량 / 타입 검증은 모두 share core 순수 함수를 거칩니다.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">탭하여 업로드</span>
      <div class="lh-upload__hint">image/* 파일만 업로드할 수 있고 5MB를 넘을 수 없습니다</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">샘플 이미지.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">업로드 중.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">초대형 파일.mov</span>
        <span class="lh-upload__file-error">파일이 크기 제한을 초과했습니다</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-upload accept="{{['image/*']}}" multiple="{{true}}" max-count="{{3}}" bind:change="onChange"></lh-upload>
```

```ts
Page({
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('files', event.detail?.files)
  },
})
```

`action`이 비어 있지 않으면 내장 `wx.uploadFile`을 사용(multipart, 진행률은
`onProgressUpdate`가 구동); 비어 있으면 `change`만 발생시키고 사용 측이
직접 업로드합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| multiple | 다중 선택 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| accept | 허용 타입(`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | 크기 상한(바이트) | number | `5242880` |
| max-count | 수량 상한(0은 무제한) | number | `0` |
| action | 업로드 주소(비어 있으면 사용 측이 직접 업로드) | string | `''` |
| name | 파일 폼 필드 이름 | string | `file` |
| header | 추가 요청 헤더 | object | `null` |
| form-data | 추가 폼 필드 | object | `null` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| change | 파일 목록 변화 | `{ files }` |
| success | 단일 파일 업로드 성공 | `{ file }` |
| error | 단일 파일 업로드 실패 | `{ file, reason }` |
| remove | 파일 제거 | `{ uid }` |

## 플랫폼 내 강등

- `drag` 드래그 앤 드롭은 도입하지 않음(MP에 HTML5 드래그 앤 드롭 없음);
  uniapp 플랫폼의 `request` 함수 prop은 properties로 전달할 수 없어
  (WXML 데이터 바인딩은 단순 데이터만 지원), `action` / `name` / `header` /
  `form-data` 선언적 props가 내장 업로드를 구동
- 도메인 화이트리스트: `action`의 대상 도메인은 위챗 공용 플랫폼 "서버
  도메인"의 uploadFile 합법 도메인에 등록되어야 하며, 그렇지 않으면 실기기
  요청이 차단됩니다; 미디어가 아닌 accept 규칙은 가장 가까운 미디어
  타입으로 매핑된 후 share `isFileRejected`가 거부를 처리; 안내 문구는
  중국어로 고정

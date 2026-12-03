# FormItem 폼 항목

폼의 최소 단위: 라벨(필수 별표 포함) + 콘텐츠 영역 + 오류 문구. 컨텍스트는 부모
`lh-form`이 relations로 전달하며(라벨 위치 / 라벨 스타일 / model), 자체 `rules`는
form 수준 rules와 병합된 뒤 share `validateFormField`를 통과합니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">이름<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">이름</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">이메일<span class="lh-form-item__required"> *</span></label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">이메일</span><input class="lh-input__inner" style="width: 100%;" value="not-an-email"></div>
      </div>
      <div class="lh-form-item__error">이메일 형식이 올바르지 않습니다</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-form model="{{model}}" rules="{{rules}}">
  <lh-form-item label="이름" prop="name">
    <lh-input value="{{model.name}}"></lh-input>
  </lh-form-item>
</lh-form>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| prop | 필드명(form model / rules의 key와 대응) | string | `''` |
| label | 라벨 문구 | string | `''` |
| required | 필수 별표(미전달 시 rules의 required에서 추론) | boolean \| string | `''` |
| rules | 이 항목의 검증 규칙(form rules와 병합, 자체 것을 우선) | array | `[]` |

## 플랫폼 내 강등

- 오류 문구는 form의 `validate` 브로드캐스트로 트리거되며, form-item 자체는 독립 검증 진입점을 제공하지 않습니다

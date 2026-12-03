# Form 폼

컨테이너 컴포넌트: `lh-form-item`을 감싸 라벨 정렬 / 검증 컨텍스트를 제공하며,
검증 규칙은 share `validateFormField` 순수 함수를 통과합니다. 폼 필드 연동은
relations 등록부로 전달되어 provide/inject가 필요하지 않습니다.

<div class="sim-frame">
  <div class="lh-form" style="display: flex; flex-direction: column; gap: 18px;">
    <div class="lh-form-item">
      <label class="lh-form-item__label">이름</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label lh-input__label--float">이름</span><input class="lh-input__inner" style="width: 100%;" value="lh-ui"></div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">수량</label>
      <div class="lh-form-item__content">
        <div class="lh-input-number">
          <span class="lh-input-number__decrease">−</span>
          <input class="lh-input-number__input" value="3">
          <span class="lh-input-number__increase">+</span>
        </div>
      </div>
    </div>
    <div class="lh-form-item">
      <label class="lh-form-item__label">메모</label>
      <div class="lh-form-item__content">
        <div class="lh-input"><span class="lh-input__label">메모</span><input class="lh-input__inner" style="width: 100%;" placeholder="선택"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-form id="form" model="{{model}}" rules="{{rules}}" label-width="80px">
  <lh-form-item label="이름" prop="name">
    <lh-input value="{{model.name}}" bindinput="onNameInput"></lh-input>
  </lh-form-item>
  <lh-form-item label="수량">
    <lh-input-number model-value="{{model.count}}" bind:change="onCountChange"></lh-input-number>
  </lh-form-item>
  <lh-form-item>
    <lh-button type="primary" bind:click="onSubmit">제출</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', count: 1 },
    rules: { name: [{ required: true, message: '이름을 입력하세요', trigger: 'blur' }] },
  },
  onSubmit() {
    const form = this.selectComponent('#form')
    form.validate()
      .then(() => wx.showToast({ title: '검증 통과', icon: 'success' }))
      .catch(() => wx.showToast({ title: '검증 실패', icon: 'none' }))
  },
})
```

메서드는 `selectComponent`로 노출됩니다: `validate()` / `validateField(prop)` /
`resetFields()` / `resetField(prop)` / `collectErrors()`.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model | 폼 데이터 객체(form-item의 prop과 연동 검증) | object | `{}` |
| rules | 검증 규칙(key가 prop명) | object | `{}` |
| label-position | 라벨 위치 `right` / `left` / `top` | string | `right` |
| label-width | 라벨 너비(숫자는 px로 변환) | string \| number | `''` |
| inline | 인라인 폼 | boolean | `false` |

## 플랫폼 내 강등

- uniapp과 지위 정렬: 검증은 모두 share core 순수 함수를 사용하며 이 저장소에 복사본이 없습니다
- 이벤트를 외부로 보내지 않음: 검증 결과는 form-item의 `__error` 뷰가 담당합니다

# Select 셀렉트

드롭다운 선택: 트리거(문구 / 지우기 / 화살표) + 팝업(`lh-root-portal` 컨테이너, 2프레임
측정 배치) + 페이지 내 투명 오버레이(외부 클릭 시 닫기). 패널 내 `scroll-view`가 옵션을
담으며, `filterable`일 때 패널 내에 필터 입력이 포함됩니다.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">옵션 1</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">선택하세요</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '옵션 1', value: '1' },
      { label: '옵션 2', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 바인딩 값 | any | — |
| options | 옵션(`{label, value, disabled?}`) | array | `[]` |
| size | 크기 | string | `''` |
| disabled | 비활성화 | boolean | `false` |
| clearable | 비우기 가능 | boolean | `false` |
| placeholder | 플레이스홀더 | string | `''` |
| filterable | 필터링 가능 | boolean | `false` |
| placement | 팝업 방위 | string | `bottom` |

## 플랫폼 내 강등

- 전환 애니메이션은 바인딩하지 않습니다(출입 상태는 visible 개폐로 직접 처리)
- 키보드 내비게이션은 연결하지 않습니다(MP에는 키보드 이벤트가 없음)

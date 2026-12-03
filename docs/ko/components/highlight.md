# Highlight 강조

텍스트 키워드 강조: `content`를 `keywords`(배열 또는 단일 문자열, 두 가지 형태)로
일치 구간 / 일반 구간으로 나누고, 일치 구간은 `lh-highlight__mark`로 표시합니다
(패밀리 토큰 색상 + semibold), 일반 구간은 일반 텍스트로 렌더링합니다.
검색 결과 강조, 핵심 정보 표시 등의 시나리오에 사용합니다.

> **플랫폼 차이(등록)**: 이 끝 단에는 플랫폼 특화가 없습니다 — 구간 분할 / 일치
> 카운트 / 잘라내기 / 대소문자 정규화는 모두 share core 순수 함수(`splitByKeywords`
> 등)를 재사용합니다. wxml에서는 함수를 호출할 수 없어, 분할 시퀀스(`segments`)는
> logic 층 `createLhHighlightViewState`가 사전 계산한 뒤 템플릿에 직접 전달되어
> 렌더링됩니다. 여러 키워드는 길이 내림차순으로 일치합니다(가장 긴 것을 우선,
> 짧은 단어가 긴 단어를 자르는 것을 방지).

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui 는 크로스엔드</span><span class="lh-highlight__mark">컴포넌트 라이브러리</span><span>패밀리, 두 혈통 아키텍처</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>일치하는 키워드가 없으면 일반 텍스트를 유지합니다(--plain)</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>검색 키워</span><span class="lh-highlight__mark">드 강조</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', '컴포넌트 라이브러리']}}" />
<!-- 단일 문자열 형태와 동일 -->
<lh-highlight content="{{longText}}" keywords="컴포넌트 라이브러리" />
```

## 대소문자 구분

기본적으로 대소문자를 구분하지 않습니다(일치 비교는 소문자 정규화를 사용하고,
일치 구간은 원문 대소문자를 유지). `case-sensitive`를 켜면 엄격하게 일치합니다:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## 커스텀 일치 스타일

`highlight-class`는 일치 구간 `lh-highlight__mark` 뒤에 추가되고,
`highlight-style`은 일치 구간의 인라인 스타일입니다:

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['문서 사이트']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## 내용 잘라내기

`max-length`를 초과하면 잘라내고 말줄임표를 보충합니다(잘라낸 뒤에도 키워드가
구간 분할에 참여). 전달하지 않거나 `null`을 전달하면 잘라내지 않습니다:

```xml
<lh-highlight content="{{longText}}" keywords="{{['컴포넌트 라이브러리']}}" max-length="{{12}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용 | `string` | `''` |
| keywords | 키워드(배열 또는 단일 문자열, 두 가지 형태) | `string \| string[]` | `[]` |
| case-sensitive | 대소문자 구분(기본 소문자 정규화 일치) | `boolean` | `false` |
| highlight-class | 일치 표시 커스텀 클래스명(`lh-highlight__mark` 뒤에 추가) | `string` | `''` |
| highlight-style | 일치 표시 커스텀 인라인 스타일 | `string` | `''` |
| max-length | 내용 최대 길이(초과 시 잘라내어 말줄임표 보충, `null`이면 잘라내지 않음) | `number \| null` | `null` |
| highlight-label | 접근성 라벨(미전달 시 표시 내용 앞 40자 요약 사용) | `string` | `''` |

## 접근성

루트 노드 `aria-role="text"` + `aria-label`: 커스텀 라벨(`highlight-label`)이
우선하며, 기본적으로 표시 내용(잘라낸 뒤)의 앞 40자 요약을 사용합니다. 이 컴포넌트는
이벤트를 발생시키지 않습니다.

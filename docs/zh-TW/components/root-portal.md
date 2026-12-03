# RootPortal 彈層承載

彈層內容承載容器：把彈層脫離頁面節點樹渲染，解決小程序元件樹內 fixed
層級被父級 `overflow` / `z-index` 截斷的問題。

> select / cascader / date-picker / time-picker / popover / popconfirm /
> drawer 等彈層元件已內部使用本元件，一般無需直接引入；自訂彈層時才需要。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">脫離頁面樹的彈層</div>
      <div style="font-size: 12px; color: #909399;">容器指標穿透，內容恢復互動</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">弹层内容</view>
</lh-root-portal>
```

容器固定 `position: fixed` 全螢幕 + `pointer-events: none`（點選穿透到頁面），
彈層內容須在自身節點恢復 `pointer-events: auto` 才可互動。

## 承載機制

- 基礎庫 **≥ 2.25.2**：走微信原生 `<root-portal>`，內容真正脫離頁面節點樹。
- 低版本基礎庫：降級為頁內 fixed view（不脫離頁面樹，層級靠 z-index 保證）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| z-index | 層級；不傳或 ≤ 0 時由 overlay 模組自 2000 起遞增分配 | number | `0` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 彈層內容（自行處理定位與 `pointer-events: auto`） |

## 端內降級

- 基礎庫 < 2.25.2 無原生 `<root-portal>`：內容不脫離頁面樹，若祖先節點
  存在 `overflow: hidden` / `transform` 仍可能截斷彈層。
- 無事件、無樣式源（share 無 root-portal 樣式，wxss 由 build-styles 的
  COMPONENT_WXSS_PATCHES 注入，見 AGENTS.md 紅線 2 例外登記）。

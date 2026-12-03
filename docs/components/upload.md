# Upload 上传

文件上传：点击触发区拉起原生选择（`wx.chooseMedia` 存在性守卫，旧基础库
回退 `chooseImage` / `chooseVideo`），文件列表自绘（名称 / 大小 / 进度条 /
状态 / 移除）。accept 归一、大小 / 数量 / 类型校验全部走 share core
纯函数。

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">点击上传</span>
      <div class="lh-upload__hint">只能上传 image/* 文件，且不超过 5MB</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">示例图片.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">正在上传.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">超大文件.mov</span>
        <span class="lh-upload__file-error">文件超过大小限制</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

`action` 非空时内置 `wx.uploadFile`（multipart，进度由
`onProgressUpdate` 驱动）；为空时只 `change` 交使用方自行上传。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| multiple | 多选 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| accept | 接受类型（`.png` / `image/*` / `image/png`） | array | `[]` |
| max-size | 大小上限（字节） | number | `5242880` |
| max-count | 数量上限（0 不限） | number | `0` |
| action | 上传地址（空则由使用方自行上传） | string | `''` |
| name | 文件表单字段名 | string | `file` |
| header | 额外请求头 | object | `null` |
| form-data | 额外表单字段 | object | `null` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 文件列表变化 | `{ files }` |
| success | 单个文件上传成功 | `{ file }` |
| error | 单个文件上传失败 | `{ file, reason }` |
| remove | 移除文件 | `{ uid }` |

## 端内降级

- `drag` 拖放不接入（MP 无 HTML5 拖放）；uniapp 端的 `request` 函数 prop
  无法跨 properties 传递（WXML 数据绑定只支持简单数据），改为 `action` /
  `name` / `header` / `form-data` 声明式 props 驱动内置上传
- 域名白名单：`action` 目标域名须在微信公众平台「服务器域名」的
  uploadFile 合法域名里登记，否则真机请求会被拦截；非媒体 accept 规则
  映射到最近媒体类型后由 share `isFileRejected` 兜底拒绝；文案固定中文

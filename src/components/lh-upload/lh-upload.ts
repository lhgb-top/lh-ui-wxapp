/**
 * lh-upload —— 文件上传
 *
 * 触发区点击拉起原生选择（wx.chooseMedia 存在性守卫，chooseImage /
 * chooseVideo 回退）；文件列表自绘（文件名 / 大小 / 进度条 / 状态 /
 * 移除）；action 非空时内置 wx.uploadFile 上传，否则 emit change 交
 * 使用方自行处理。
 *
 * 【aria】触发区 role=button + aria-label + aria-disabled（share
 * getUploadDropzoneAria 真源展平）；文件项 aria-describedby 关联状态
 * 描述元素（share getUploadFileAria 真源）；上传进度条 role=progressbar
 * + aria-valuenow；移除按钮 role=button + aria-label（share locales
 * upload.remove 真源）。
 */
import type { WxComponentOptions, WxComponentInstance } from '../../types/wx'
import {
  chooseWxFiles,
  createUid,
  formatFileSize,
  getTriggerHint,
  getUploadClasses,
  getUploadFileAriaAttrs,
  getUploadFileClasses,
  getUploadFileStatusId,
  getUploadListLabel,
  getUploadRemoveLabel,
  getUploadTriggerAriaAttrs,
  isChooseCancelled,
  isCountExceeded,
  isFileRejectedByAccept,
  isFileSizeExceeded,
  LH_UPLOAD_DEFAULTS,
  normalizeAccept,
  patchFile,
  removeFile,
  uploadWxFile,
} from './logic'
import type { LhWxUploadFile, LhUploadProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

interface LhUploadInstance extends WxComponentInstance {
  buildViewState(): void
  openChooser(): void
  addFiles(incoming: Array<{ path: string; name: string; size: number; type: string }>): void
  applyFileList(files: LhWxUploadFile[]): LhWxUploadFile[]
  startUpload(record: LhWxUploadFile): Promise<void>
}

export function createLhUploadOptions(): WxComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      multiple: { type: Boolean, value: LH_UPLOAD_DEFAULTS.multiple },
      disabled: { type: Boolean, value: LH_UPLOAD_DEFAULTS.disabled },
      accept: { type: Array, value: LH_UPLOAD_DEFAULTS.accept },
      'max-size': { type: Number, value: LH_UPLOAD_DEFAULTS.maxSize },
      'max-count': { type: Number, value: LH_UPLOAD_DEFAULTS.maxCount },
      action: { type: String, value: LH_UPLOAD_DEFAULTS.action },
      name: { type: String, value: LH_UPLOAD_DEFAULTS.name },
      header: { type: Object, value: LH_UPLOAD_DEFAULTS.header },
      'form-data': { type: Object, value: LH_UPLOAD_DEFAULTS.formData },
    },

    data: {
      classes: [] as string[],
      triggerHint: '',
      fileList: [] as Array<
        LhWxUploadFile & {
          fileClasses: string
          statusId: string
          ariaDescribedby: string
          removeAriaLabel: string
        }
      >,
      errorMessage: '',
      // 触发区 aria（share getUploadDropzoneAria 真源展平）
      triggerAriaRole: 'button',
      triggerAriaDisabled: false,
      // 列表 / 移除按钮可达名称（share locales 真源）
      listAriaRole: 'list',
      listAriaLabel: '',
    },

    observers: {
      'multiple, disabled, accept, max-size, max-count, action, name, header, form-data': function (
        this: LhUploadInstance,
      ) {
        this.buildViewState()
      },
    },

    lifetimes: {
      attached(this: LhUploadInstance) {
        this.buildViewState()
      },
    },

    methods: {
      buildViewState(this: LhUploadInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const triggerAria = getUploadTriggerAriaAttrs(props.disabled)
        this.setData({
          classes: getUploadClasses(props),
          triggerHint: getTriggerHint(props),
          triggerAriaRole: triggerAria.role,
          triggerAriaDisabled: triggerAria.disabled,
          listAriaRole: 'list',
          listAriaLabel: getUploadListLabel(),
        })
      },
      async openChooser(this: LhUploadInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        if (props.disabled) return
        try {
          const picked = await chooseWxFiles({
            accept: normalizeAccept(props.accept as string[] | string | null | undefined),
            multiple: props.multiple,
            maxCount: props.maxCount,
          })
          this.addFiles(picked)
        } catch (reason) {
          if (!isChooseCancelled(reason)) {
            this.setData({
              errorMessage: reason instanceof Error ? reason.message : String(reason),
            })
          }
        }
      },
      addFiles(
        this: LhUploadInstance,
        incoming: Array<{ path: string; name: string; size: number; type: string }>,
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const accept = normalizeAccept(props.accept as string[] | string | null | undefined)
        const fileList = (this.data.fileList as LhWxUploadFile[]).slice()
        let errorMessage = ''
        const pending: LhWxUploadFile[] = []
        for (const file of incoming) {
          if (isCountExceeded(fileList.length + pending.length, props.maxCount)) {
            errorMessage = '超出数量限制'
            break
          }
          if (isFileSizeExceeded(file.size, props.maxSize)) {
            errorMessage = '文件超出大小限制'
            continue
          }
          if (isFileRejectedByAccept(file, accept)) {
            errorMessage = '文件类型不允许'
            continue
          }
          const record: LhWxUploadFile = {
            uid: createUid(),
            name: file.name,
            size: file.size,
            status: 'ready',
            percent: 0,
            path: file.path,
          }
          pending.push(record)
          fileList.push(record)
        }
        this.setData({
          fileList: this.applyFileList(fileList),
          errorMessage,
        })
        for (const record of pending) {
          this.triggerEvent('change', { files: fileList })
          if (props.action) void this.startUpload(record)
        }
        if (pending.length === 0 && errorMessage) {
          this.triggerEvent('change', { files: fileList })
        }
      },
      /** 写入文件列表（附带渲染用 classes / 大小文案预计算） */
      applyFileList(this: LhUploadInstance, files: LhWxUploadFile[]): LhWxUploadFile[] {
        const removeLabel = getUploadRemoveLabel()
        const rendered = files.map((file) => {
          const statusId = getUploadFileStatusId(file.uid)
          const fileAria = getUploadFileAriaAttrs(statusId)
          return {
            ...file,
            fileClasses: getUploadFileClasses(file.status).join(' '),
            sizeText: formatFileSize(file.size),
            statusId,
            ariaDescribedby: fileAria.describedby,
            removeAriaLabel: `${removeLabel} ${file.name}`,
          }
        })
        this.setData({ fileList: rendered })
        return rendered
      },
      async startUpload(this: LhUploadInstance, record: LhWxUploadFile) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const patch = (next: Partial<LhWxUploadFile>) => {
          const fileList = patchFile(
            (this.data.fileList as LhWxUploadFile[]).slice(),
            record.uid,
            next,
          )
          return this.applyFileList(fileList)
        }
        patch({ status: 'uploading', percent: 0 })
        try {
          const result = await uploadWxFile(
            props.action,
            { path: record.path, name: record.name, size: record.size, type: '' },
            { name: props.name, header: props.header, formData: props.formData },
            (percent) => patch({ percent }),
          )
          const fileList = patch({ status: 'success', percent: 100, url: result.url })
          const done = fileList.find((item) => item.uid === record.uid)
          if (done) this.triggerEvent('success', { file: done })
        } catch (error) {
          const reason = error instanceof Error ? error.message : String(error)
          const fileList = patch({ status: 'fail', error: reason })
          const failed = fileList.find((item) => item.uid === record.uid)
          if (failed) this.triggerEvent('error', { file: failed, reason })
        }
        this.triggerEvent('change', { files: this.data.fileList })
      },
      onRemoveTap(
        this: LhUploadInstance,
        event: { currentTarget?: { dataset?: { uid?: string } } },
      ) {
        const uid = event.currentTarget?.dataset?.uid
        if (!uid) return
        const fileList = removeFile((this.data.fileList as LhWxUploadFile[]).slice(), uid)
        this.setData({ fileList: this.applyFileList(fileList) })
        this.triggerEvent('remove', { uid })
        this.triggerEvent('change', { files: fileList })
      },
      noop() {},
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhUploadOptions())
}

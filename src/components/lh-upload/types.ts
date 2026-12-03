/**
 * lh-upload 属性与事件的对外类型（消费 share core upload 契约）
 */
export type { LhUploadProps, LhWxFile, LhWxUploadFile } from './logic'
export {
  LH_UPLOAD_DEFAULTS,
  chooseWxFiles,
  classifyAccept,
  createUid,
  formatFileSize,
  getTriggerHint,
  getUploadClasses,
  getUploadFileClasses,
  inferMimeType,
  isChooseCancelled,
  isCountExceeded,
  isFileRejectedByAccept,
  isFileSizeExceeded,
  normalizeAccept,
  patchFile,
  removeFile,
  uploadWxFile,
} from './logic'
export type { LhUploadFile, LhUploadFileStatus } from '@lh-ui/share/lib/core/upload/types'

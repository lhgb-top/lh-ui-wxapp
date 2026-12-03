/**
 * lh-upload logic 逻辑层单测
 *
 * 从 tests/components.spec.ts 按组件拆分（测试深度重构 Track B）；
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装），断言保持原样。
 */
import { describe, expect, it } from 'vitest'

import {
  classifyAccept,
  formatFileSize,
  getUploadClasses,
  isChooseCancelled,
  isCountExceeded,
  isFileRejectedByAccept,
  isFileSizeExceeded,
  LH_UPLOAD_DEFAULTS,
  normalizeAccept,
  patchFile,
  removeFile,
} from '../../src/components/lh-upload/logic'

describe('lh-upload logic', () => {
  it('容器类（share getUploadClassNames 真源）', () => {
    expect(getUploadClasses(LH_UPLOAD_DEFAULTS)).toContain('lh-upload')
    expect(getUploadClasses({ ...LH_UPLOAD_DEFAULTS, disabled: true })).toContain(
      'lh-upload--disabled',
    )
  })

  it('accept 归一 + 类型拒绝判定（share 真源）', () => {
    expect(normalizeAccept('image/*,.png')).toEqual(['image/*', '.png'])
    expect(isFileRejectedByAccept({ name: 'a.png', type: 'image/png' }, ['.jpg'])).toBe(true)
    expect(isFileRejectedByAccept({ name: 'a.png', type: 'image/png' }, ['image/*'])).toBe(false)
    expect(isFileRejectedByAccept({ name: 'a.txt', type: '' }, [])).toBe(false)
  })

  it('大小 / 数量校验（share 真源）', () => {
    expect(isFileSizeExceeded(1024, 512)).toBe(true)
    expect(isFileSizeExceeded(1024, 2048)).toBe(false)
    expect(isCountExceeded(3, 3)).toBe(true)
    expect(isCountExceeded(3, 0)).toBe(false)
  })

  it('文件项更新 / 移除（share 不可变真源）', () => {
    const files = [
      { uid: '1', name: 'a', size: 1, status: 'ready' as const, percent: 0, path: 'x' },
      { uid: '2', name: 'b', size: 2, status: 'ready' as const, percent: 0, path: 'y' },
    ]
    expect(patchFile(files, '1', { status: 'success' })[0].status).toBe('success')
    expect(removeFile(files, '1')).toHaveLength(1)
    expect(files[0].status).toBe('ready')
  })

  it('文件大小格式化（share 真源）', () => {
    expect(formatFileSize(512)).toBe('512 B')
    expect(formatFileSize(2048)).toBe('2.0 KB')
  })

  it('accept 归一到媒体类型', () => {
    expect(classifyAccept([])).toBe('media')
    expect(classifyAccept(['.png'])).toBe('image')
    expect(classifyAccept(['video/*'])).toBe('video')
    expect(classifyAccept(['image/*', 'video/*'])).toBe('media')
  })

  it('取消选择识别（errMsg 含 cancel）', () => {
    expect(isChooseCancelled(new Error('chooseMedia:fail cancel'))).toBe(true)
    expect(isChooseCancelled(new Error('network error'))).toBe(false)
  })
})
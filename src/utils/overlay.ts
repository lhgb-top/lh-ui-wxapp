/**
 * 弹层叠加管理（z-index 分配 + 弹层栈）
 *
 * 与 lh-ui-uniapp 的 useLhZIndex / useLhOverlayStack 对齐：模块级单例，
 * zIndex 自 2000 递增（每次打开弹层取新值）；弹层栈维护打开顺序，
 * 「点击遮罩只关栈顶」依此判定。小程序无键盘焦点语义，栈不承担焦点还原，
 * 仅服务于遮罩点击。
 */

const Z_INDEX_BASE = 2000
let zIndexCursor = Z_INDEX_BASE

/** 取下一个 z-index（每次弹层打开调用） */
export function nextLhZIndex(): number {
  zIndexCursor += 1
  return zIndexCursor
}

/** 重置游标（仅测试用：保证用例间确定性） */
export function resetLhZIndex(): void {
  zIndexCursor = Z_INDEX_BASE
}

const overlayStack: string[] = []

/** 弹层入栈（打开时调用，id 为弹层实例唯一标识） */
export function registerLhOverlay(id: string): void {
  if (!overlayStack.includes(id)) overlayStack.push(id)
}

/** 弹层出栈（关闭时调用） */
export function unregisterLhOverlay(id: string): void {
  const index = overlayStack.indexOf(id)
  if (index >= 0) overlayStack.splice(index, 1)
}

/** 是否栈顶（遮罩点击仅关栈顶） */
export function isLhOverlayTopmost(id: string): boolean {
  return overlayStack.length > 0 && overlayStack[overlayStack.length - 1] === id
}

/** 栈深度（测试与调试用） */
export function getLhOverlayStackDepth(): number {
  return overlayStack.length
}

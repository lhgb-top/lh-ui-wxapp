/**
 * registry + 契约反向扫描测试
 *
 * 【家族对齐】机制对齐 uniapp 仓的 registry.spec：src/index.ts 的清单与
 * src/components 真实目录、各组件 createLh<Name>Options 工厂导出三者必须一致，
 * 且 properties 默认值与 logic 层 LH_*_DEFAULTS 常量一致（防跨端漂移，
 * 对齐总纲 R-n2 精神）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_WXAPP_COMPONENTS,
  LH_WXAPP_HOSTS,
  createLhButtonOptions,
  createLhCheckboxOptions,
  createLhConfigProviderOptions,
  createLhDialogOptions,
  createLhIconOptions,
  createLhInputOptions,
  createLhLoadingHostOptions,
  createLhMessageHostOptions,
  createLhRadioOptions,
  createLhSwitchOptions,
  createLhTagOptions,
} from '../src/index'

// 不用 import.meta.url：vitest 跑在仓根，process.cwd() 即仓库根
const root = process.cwd()

/** 挂载点组件在 src/{message,loading}，其余组件在 src/components/<name> */
const componentRoot = (name: string) =>
  name === 'lh-message-host'
    ? 'src/message'
    : name === 'lh-loading-host'
      ? 'src/loading'
      : `src/components/${name}`

const FACTORIES: Record<string, () => { properties?: Record<string, unknown> }> = {
  'lh-button': createLhButtonOptions,
  'lh-icon': createLhIconOptions,
  'lh-input': createLhInputOptions,
  'lh-tag': createLhTagOptions,
  'lh-checkbox': createLhCheckboxOptions,
  'lh-radio': createLhRadioOptions,
  'lh-switch': createLhSwitchOptions,
  'lh-dialog': createLhDialogOptions,
  'lh-config-provider': createLhConfigProviderOptions,
  'lh-message-host': createLhMessageHostOptions,
  'lh-loading-host': createLhLoadingHostOptions,
}

describe('registry 反向扫描', () => {
  it('src/components 目录与 LH_WXAPP_COMPONENTS 一致', () => {
    const dir = path.join(root, 'src/components')
    const onDisk = fs
      .readdirSync(dir)
      .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
      .sort()
    expect(onDisk).toEqual([...LH_WXAPP_COMPONENTS].sort())
  })

  it('每个注册组件都有四件套（ts/json/wxml）与工厂函数', () => {
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const dir = path.join(root, componentRoot(name))
      const tsFile = path.join(dir, `${name}.ts`)
      expect(fs.existsSync(tsFile), `${tsFile} 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.json`)), `${name}.json 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.wxml`)), `${name}.wxml 缺失`).toBe(true)
      expect(FACTORIES[name], `${name} 未导出 createLh*Options 工厂`).toBeDefined()
    }
  })

  it('组件 json 声明符合四件套约定（component + shared + addGlobalClass）', () => {
    for (const name of [...LH_WXAPP_COMPONENTS, ...LH_WXAPP_HOSTS]) {
      const dir = path.join(root, componentRoot(name))
      const json = JSON.parse(fs.readFileSync(path.join(dir, `${name}.json`), 'utf-8'))
      expect(json.component, `${name} json 缺 component`).toBe(true)
      expect(json.styleIsolation, `${name} json styleIsolation 应为 shared`).toBe('shared')
      expect(json.addGlobalClass, `${name} json 缺 addGlobalClass`).toBe(true)
    }
  })
})

describe('properties 默认值与 logic 层常量一致（防漂移）', () => {
  it('lh-button 默认 type=default / loading=false / disabled=false', () => {
    const props = createLhButtonOptions().properties as Record<string, { value?: unknown }>
    expect(props.type?.value).toBe('default')
    expect(props.loading?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
  })

  it('lh-switch 默认 checked=false', () => {
    const props = createLhSwitchOptions().properties as Record<string, { value?: unknown }>
    expect(props.checked?.value).toBe(false)
  })

  it('lh-input 默认 value 空串 / label-position=float', () => {
    const props = createLhInputOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props['label-position']?.value).toBe('float')
  })

  it('lh-dialog 默认 lockScroll / closeOnClickModal', () => {
    const props = createLhDialogOptions().properties as Record<string, { value?: unknown }>
    expect(props['lock-scroll']?.value).toBe(true)
    expect(props['close-on-click-modal']?.value).toBe(true)
  })
})

/**
 * 微信小程序运行时全局声明
 *
 * `Component` 是小程序运行时注入的全局构造器，本仓 tsconfig 直接编译组件源
 * （不依赖任何第三方小程序类型包，零依赖约束），在此声明其全局类型即可。
 * 本文件**不得**出现顶层 import / export（否则退化为模块，声明不再全局可见）。
 */

declare function Component(options: import('./wx').WxComponentOptions): void

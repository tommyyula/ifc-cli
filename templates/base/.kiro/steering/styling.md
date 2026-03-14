---
inclusion: fileMatch
fileMatchPattern: ['*.css', '*.less', '*.jsx', '*.tsx']
---

# 样式开发规范

## 项目样式规则

- 优先使用shadcn定义的class变量，和tailwind主题样式，进行样式开发
- 使用项目自定义的颜色主题系统（src/index.css）

## Tailwind CSS 使用

- 遵循移动优先的响应式设计原则
- use Shadcn components only and Shadcn variable color names only

## 自定义颜色系统

项目在 [src/index.css](mdc:src/index.css) 中定义了完整的颜色系统的变量，符合tailwind工程使用

## 样式开发原则

- 使用 Tailwind CSS 的响应式类（sm:, md:, lg:, xl:）
- 使用 shadcn/ui 组件库保持设计一致性
- 使用 CSS 变量定义主题色彩

## 组件样式

- 使用 `className` 属性应用 Tailwind 类
- 复杂样式使用 `clsx` 或 `classnames` 库组合
- 避免内联样式，优先使用 Tailwind 类

## 响应式设计

- 移动优先：先写移动端样式，再添加断点
- 使用 Tailwind 响应式前缀：`sm:`, `md:`, `lg:`, `xl:`
- 测试不同屏幕尺寸的显示效果

## 动画和过渡

- 使用 Tailwind 的 `transition-*` 类
- 自定义动画在 `tailwind.config.js` 中定义
- 使用 `animate-*` 类应用动画

## 可访问性

- 确保足够的颜色对比度
- 使用语义化的颜色类名
- 支持键盘导航和屏幕阅读器

---
inclusion: fileMatch
fileMatchPattern: ['*.js', '*.ts', '*.tsx']
---

# 代码质量规范

## ESLint 配置

项目使用 [eslint.config.js](mdc:eslint.config.js) 进行代码质量检查：

- 支持 JavaScript、TypeScript、React、JSX、TSX 文件
- 启用 Tailwind CSS 类名检查和排序
- 启用 Prettier 集成
- 遵循 Airbnb JavaScript/TypeScript 代码风格指南

## 代码风格

- 使用单引号，分号结尾
- 缩进使用 2 个空格
- 行尾使用 LF 换行符
- 最大行长度 80 字符
- 使用可选链和空值合并操作符
- 遵循eslint.config.js配置的编码规范

## TypeScript 规范

- 使用 TypeScript 严格模式
- 避免不必要的类型断言
- 正确定义接口和类型
- 使用泛型提高代码复用性
- **🔴 重要**: 遵循 [TypeScript 导入/导出规范](mdc:typescript-imports.mdc)（避免反复出现的模块导入错误）
  - ✅ 枚举必须使用 `import { Enum }` 而非 `import type { Enum }`
  - ✅ 枚举重新导出必须使用 `export { Enum }` 而非 `export type { Enum }`
  - ✅ 接口/类型别名使用 `import type` 和 `export type`

## 命名规范

- 组件文件：PascalCase（如 `UserProfile.tsx`）
- 工具函数：camelCase（如 `formatDate.ts`）
- 常量文件：UPPER_SNAKE_CASE（如 `API_ENDPOINTS.ts`）
- 样式文件：与组件同名（如 `UserProfile.module.css`）

## 注释规范

- 使用 JSDoc 格式注释函数和组件
- 复杂逻辑需要添加行内注释
- 注释使用中文，便于团队理解

## 性能优化

- 避免在渲染函数中创建新对象
- 正确清理副作用
- 避免内存泄漏
- 使用 React.memo 优化组件渲染

## 错误处理

- 使用 try-catch 处理异步错误
- 提供有意义的错误信息
- 实现全局错误边界
- 区分开发和生产环境错误

## 安全规范

- 避免使用 dangerouslySetInnerHTML
- 验证用户输入
- 使用 HTTPS 进行 API 调用
- 避免在客户端存储敏感信息

## Git 提交规范

- 使用语义化提交信息
- 格式：`type(scope): description`
- 类型：feat, fix, docs, style, refactor, test, chore

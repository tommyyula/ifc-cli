---
inclusion: fileMatch
fileMatchPattern: ['*.config.js', 'vite.config.js', 'package.json']
---

# 构建工具配置

## Vite 构建工具

项目使用 Vite 作为构建工具，配置文件为 [vite.config.js](mdc:vite.config.js)：

- 支持 React 和 TypeScript
- 配置了 CSS 模块支持
- 启用了压缩插件
- 支持热模块替换（HMR）

## 包管理

项目依赖配置在 [package.json](mdc:package.json) 中：

- 使用 npm 作为包管理器
- 主要依赖包括 React 18、TypeScript、Tailwind CSS
- 开发依赖包括 ESLint、Prettier、Vite 等

## 开发脚本

```json
{
  "dev": "vite", // 开发服务器
  "build": "vite build", // 生产构建
  "lint": "eslint .", // 代码检查
  "lint:fix": "eslint . --fix", // 自动修复
  "format": "prettier --write", // 代码格式化
  "preview": "vite preview" // 预览构建结果
}
```

## 代码质量工具

- **ESLint**: 使用 [eslint.config.js](mdc:eslint.config.js) 配置
- **Prettier**: 代码格式化
- **TypeScript**: 类型检查
- **Tailwind CSS**: 样式检查和排序

## 环境配置

- 支持环境变量配置
- 区分开发、测试、生产环境
- 使用 `.env` 文件管理环境变量

## 构建优化

- 代码分割和懒加载
- 资源压缩和优化
- 缓存策略配置
- 性能监控和分析

## 部署配置

- 支持 Docker 部署（[Dockerfile](mdc:Dockerfile)）
- 静态资源优化
- CDN 配置支持
- 环境变量管理

## 开发工具集成

- VS Code 配置
- Git hooks 配置

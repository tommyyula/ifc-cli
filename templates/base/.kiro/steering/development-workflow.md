---
inclusion: always
---

# 开发工作流程

## 项目启动

1. 安装依赖：`npm install`
2. 启动开发服务器：`npm run dev`

## 开发规范

- 遵循 [代码质量规范](mdc:code-quality.mdc)
- 使用 [React 开发规范](mdc:react-development.mdc)
- 应用 [样式开发规范](mdc:styling.mdc)
- 遵循 [API 集成规范](mdc:api-integration.mdc)
- 遵循 [Mock 数据开发规范](mdc:mock-development.mdc)
- 尽量减少不必要的md文件生成，减少token的消耗

## 项目结构

- 查看 [项目结构指南](mdc:project-structure.mdc) 了解代码组织
- 使用 [UI 组件库规范](mdc:component-library.mdc) 开发组件
- 参考 [构建工具配置](mdc:build-tools.mdc) 进行项目配置

## 开发流程

1. **功能开发**：创建新组件必须符合规范
2. **样式开发**：使用 Tailwind CSS 和 shadcn/ui
3. **API 集成**：在 `src/api/` 目录下添加接口
4. **Mock 数据**：在 `src/api-mocks/` 目录下创建 Mock 文件（开发环境）
5. **类型定义**：在 `src/types/` 目录下定义 TypeScript 类型

## 提交规范

- 使用语义化提交信息
- 格式：`type(scope): description`
- 类型：feat, fix, docs, style, refactor, test, chore

## 部署流程

- 构建生产版本：`npm run build`
- 预览构建结果：`npm run preview`

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
```

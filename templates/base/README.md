# <%= projectName %>

基于 React + TypeScript + Vite 的项目模板。

A project template based on React + TypeScript + Vite.

## 技术栈 / Tech Stack

- ⚛️ React 19
- 📘 TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS
- 🧩 shadcn/ui <% if (hasReactRouter) { %>
- 🛣️ React Router <% } %> <% if (hasTanstackQuery) { %>
- 🔄 TanStack Query <% } %> <% if (hasZustand) { %>
- 🐻 Zustand <% } %> <% if (hasMockServer) { %>
- 🎭 Mock Server (vite-plugin-mock) <% } %>

## 开始使用 / Getting Started

```bash
# 安装依赖 / Install dependencies
npm install

# 启动开发服务器 / Start development server
npm run dev

# 构建生产版本 / Build for production
npm run build

# 预览生产版本 / Preview production build
npm run preview
```

## 项目结构 / Project Structure

```
src/
├── components/          # 组件 / Components
│   └── ui/             # shadcn/ui 基础组件 / shadcn/ui base components
├── pages/              # 页面 / Pages
├── hooks/              # 自定义 Hooks / Custom hooks
├── lib/                # 工具函数 / Utility functions
├── types/              # 类型定义 / Type definitions
└── api/                # API 接口 / API interfaces
```

## 开发规范 / Development Guidelines

- 使用 TypeScript 进行类型检查 / Use TypeScript for type checking
- 遵循 ESLint 和 Prettier 代码规范 / Follow ESLint and Prettier code standards
- 使用 Tailwind CSS 进行样式开发 / Use Tailwind CSS for styling
- 优先使用 shadcn/ui 组件库 / Prefer shadcn/ui component library

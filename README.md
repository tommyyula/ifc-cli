# create-project

🚀 CLI 脚手架工具，用于快速创建 React + TypeScript + Vite 项目。

🚀 CLI scaffolding tool for quickly creating React + TypeScript + Vite projects.

## 特性 / Features

- ⚡ 基于 Vite 的快速开发体验 / Fast development experience based on Vite
- 📘 TypeScript 严格模式 / TypeScript strict mode
- 🎨 Tailwind CSS + shadcn/ui 组件库 / Tailwind CSS + shadcn/ui component library
- 🔧 ESLint 9 + Prettier 代码规范 / ESLint 9 + Prettier code standards
- 🤖 Kiro AI 助手配置 / Kiro AI assistant configuration
- 📦 可选功能模块 / Optional feature modules:
  - React Router - 客户端路由 / Client-side routing
  - TanStack Query - 服务端状态管理 / Server state management
  - Zustand - 轻量级状态管理 / Lightweight state management
  - Mock Server - 开发环境 Mock 数据 / Development mock data

## Kiro AI 配置 / Kiro AI Configuration

脚手架支持自动配置 Kiro AI 助手，包括：The scaffolding supports automatic Kiro AI assistant configuration, including:

- **MCP 服务器配置 / MCP Server Configuration**
  - shadcn/ui MCP 服务器 / shadcn/ui MCP server
  - Jira 集成（可选）/ Jira integration (optional)
  - Confluence 集成（可选）/ Confluence integration (optional)

- **Steering 规则 / Steering Rules**
  - AI 编码规范 / AI coding standards
  - 双语回复规范 / Bilingual response guidelines
  - 项目结构指南 / Project structure guide
  - API 集成规范 / API integration standards
  - 表单开发规范 / Form development standards
  - 表格开发规范 / Table development standards
  - 等 15 个规范文件 / And 15 more specification files

创建项目时会询问是否配置 Kiro，如果选择是，会继续询问 Jira 和 Confluence 的账号密码。When creating a project, you will be asked whether to
configure Kiro. If yes, you will be prompted for Jira and Confluence credentials.

## 使用方法 / Usage

```bash
# 使用 npx 运行 / Run with npx
npx create-project my-app

# 使用默认配置 / Use default configuration
npx create-project my-app --yes

# 跳过依赖安装 / Skip dependency installation
npx create-project my-app --skip-install
```

## 命令行参数 / Command Line Options

| 参数 / Option           | 说明 / Description                          |
| ----------------------- | ------------------------------------------- |
| `[project-name]`        | 项目名称 / Project name                     |
| `-v, --version`         | 显示版本号 / Display version number         |
| `-y, --yes`             | 使用默认配置 / Use default configuration    |
| `--skip-install`        | 跳过依赖安装 / Skip dependency installation |
| `-t, --template <name>` | 使用指定模板 / Use specified template       |
| `-h, --help`            | 显示帮助信息 / Display help information     |

## 生成的项目结构 / Generated Project Structure

```
my-app/
├── .kiro/                  # Kiro AI 配置 / Kiro AI configuration
│   ├── settings/          # MCP 服务器配置 / MCP server settings
│   │   └── mcp.json
│   └── steering/          # AI 指导规则 / AI steering rules
│       ├── ai-coding-standards.md
│       ├── bilingual-response.md
│       └── ...
├── public/                 # 静态资源 / Static assets
├── src/
│   ├── components/        # 组件 / Components
│   │   └── ui/           # shadcn/ui 基础组件 / shadcn/ui base components
│   ├── pages/            # 页面 / Pages
│   ├── hooks/            # 自定义 Hooks / Custom hooks
│   ├── lib/              # 工具函数 / Utility functions
│   ├── types/            # 类型定义 / Type definitions
│   ├── api/              # API 接口 / API interfaces
│   ├── App.tsx           # 应用入口组件 / App entry component
│   ├── main.tsx          # 应用入口 / App entry
│   └── index.css         # 全局样式 / Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── eslint.config.js
└── .prettierrc
```

## 开发 / Development

```bash
# 安装依赖 / Install dependencies
npm install

# 构建 / Build
npm run build

# 开发模式 / Development mode
npm run dev
```

## 许可证 / License

MIT

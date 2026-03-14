---
inclusion: always
---

# Project Structure Guide

## 项目概述

这是一个基于 React 19 + TypeScript + Vite 的人力资源管理系统前端项目（HRMOB），使用 Tailwind CSS 和 shadcn/ui 组件库。

## 主要入口文件

- [main.tsx](mdc:src/main.tsx) - 应用入口点
- [RootLayout.tsx](mdc:src/layouts/RootLayout.tsx) - 根布局组件
- [routers/index.tsx](mdc:src/routers/index.tsx) - 路由配置

## 目录结构说明

```
src/
├── api/                          # API 接口层
│   ├── lifecycle-flow/           # 生命周期流程相关 API
│   ├── login.ts                  # 登录 API
│   ├── onboarding/               # 入职相关 API
│   ├── role/                     # 角色相关 API
│   ├── task-library/             # 任务库 API
│   ├── task-templates/           # 任务模板 API
│   ├── user/                     # 用户相关 API
│   └── user-account/             # 用户账户 API
│
├── api-mocks/                    # Mock 数据（开发环境）
│   └── *.ts                      # 各模块 Mock 文件
│
├── components/                   # 公共组件
│   ├── ui/                       # shadcn/ui 基础组件
│   ├── filter-multi-select/      # 多选筛选器组件
│   ├── InfiniteScrollContainer/  # 无限滚动容器
│   ├── data-table.tsx            # 通用数据表格
│   ├── app-sidebar.tsx           # 应用侧边栏
│   ├── providers.tsx             # 全局 Providers
│   └── theme-provider.tsx        # 主题 Provider
│
├── features/                     # 功能模块（按业务领域组织）
│   └── lifecycle-tasks/          # 生命周期任务功能
│       ├── components/           # 功能组件
│       ├── types.ts              # 类型定义
│       └── *-config.ts           # 配置文件
│
├── hooks/                        # 自定义 Hooks
│   ├── mutations/                # TanStack Query Mutations
│   ├── queries/                  # TanStack Query Queries
│   └── use-*.ts                  # 其他自定义 Hooks
│
├── layouts/                      # 布局组件
│   └── RootLayout.tsx            # 根布局
│
├── lib/                          # 库配置和工具
│   ├── http-client.ts            # HTTP 客户端配置
│   ├── utils.ts                  # 通用工具函数
│   └── validation/               # Zod Schema 验证规则
│       └── *.schema.ts           # 各模块验证 Schema
│
├── pages/                        # 页面组件
│   ├── Dashboard/                # 仪表板页面
│   ├── User/                     # 用户管理页面
│   │   ├── components/           # 页面子组件
│   │   ├── hooks/                # 页面专用 Hooks
│   │   └── index.tsx             # 页面入口
│   ├── OnboardingTemplates/      # 入职模板页面
│   ├── OnboardingTasks/          # 入职任务页面
│   ├── ResignationTasks/         # 离职任务页面
│   ├── TaskLibrary/              # 任务库页面
│   └── CreateTemplate/           # 创建模板页面
│
├── routers/                      # 路由配置
│   └── index.tsx                 # 路由定义
│
├── types/                        # 全局类型定义
│   └── api.ts                    # API 相关类型
│
├── utils/                        # 工具函数
│   └── *.ts                      # 各类工具
│
├── config/                       # 应用配置
│   └── index.ts                  # 配置入口
│
├── index.css                     # 全局样式（Tailwind）
└── main.tsx                      # 应用入口
```

## 模块组织规范

### API 模块结构

每个 API 模块包含：

- `index.ts` - API 函数导出
- `types.ts` - TypeScript 类型定义

```
src/api/user/
├── index.ts      # API 函数
├── types.ts      # 类型定义
└── mock-data.ts  # Mock 数据（可选）
```

### 页面模块结构

复杂页面采用模块化组织：

```
src/pages/User/
├── components/           # 页面子组件
│   ├── UserTable.tsx
│   ├── UserTableColumns.tsx
│   ├── UserTableToolbar.tsx
│   └── UserActionsMenu.tsx
├── hooks/               # 页面专用 Hooks
│   └── useUserList.ts
├── types.ts             # 页面类型定义
└── index.tsx            # 页面入口
```

### 功能模块结构（features）

跨页面复用的功能模块：

```
src/features/lifecycle-tasks/
├── components/          # 功能组件
├── types.ts             # 类型定义
├── index.ts             # 模块导出
└── *-config.ts          # 配置文件
```

## 配置文件

- [package.json](mdc:package.json) - 项目依赖和脚本
- [eslint.config.js](mdc:eslint.config.js) - ESLint 配置
- [tailwind.config.js](mdc:tailwind.config.js) - Tailwind CSS 配置
- [vite.config.ts](mdc:vite.config.ts) - Vite 构建配置
- [tsconfig.json](mdc:tsconfig.json) - TypeScript 配置
- [components.json](mdc:components.json) - shadcn/ui 配置

## 开发规范

### 基础开发规范

- **禁止新建 JavaScript 文件**：所有新文件必须使用 TypeScript（`.ts` 或 `.tsx`）
- 使用 TypeScript 进行类型检查
- 遵循 ESLint 和 Prettier 代码规范
- 使用 Tailwind CSS 进行样式开发
- 优先使用 shadcn/ui 组件库
- 组件文件使用 PascalCase 命名
- 工具函数使用 camelCase 命名
- 新开发的组件必须使用 shadcn 的 ui 组件作为基础 ui 组件库进行开发
- 创建新组件和修改原有代码的过程中，把单一的功能封装成单一组件，抽离到单一的文件，引入使用

### 类型定义规范

- **API 类型**：在 `src/api/[module]/types.ts` 中定义
- **页面类型**：在 `src/pages/[Page]/types.ts` 中定义
- **全局类型**：在 `src/types/` 目录下定义
- **Zod Schema**：在 `src/lib/validation/*.schema.ts` 中定义

### 路径别名

```typescript
// tsconfig.json 中配置的路径别名
@/*           → src/*
components/*  → src/components/*
pages/*       → src/pages/*
utils/*       → src/utils/*
hooks/*       → src/hooks/*
```

## 表单开发规范

### 强制使用 shadcn/ui Form 组件

- **统一表单实现**：所有表单组件必须使用 shadcn/ui 的 Form 组件实现
- **技术栈组合**：Form 组件必须与 React Hook Form + Zod 结合使用
- **Schema 位置**：Zod Schema 统一放在 `src/lib/validation/` 目录

### 表单组件结构模板

```tsx
// 1. 导入必要的依赖
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// 2. 导入 shadcn/ui 组件
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

// 3. 定义 Zod Schema（或从 lib/validation 导入）
const formSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
});

// 4. 组件实现
export const MyForm: React.FC = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      email: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='username'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder='Enter username' {...field} />
              </FormControl>
              <FormDescription>This is your public display name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit'>Submit</Button>
      </form>
    </Form>
  );
};
```

## 数据获取规范

### TanStack Query 使用

- **Queries**：放在 `src/hooks/queries/` 目录
- **Mutations**：放在 `src/hooks/mutations/` 目录
- **Query Keys**：使用工厂函数统一管理

```typescript
// src/hooks/queries/useUserList.ts
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Filters) => [...userKeys.lists(), filters] as const,
  detail: (id: string) => [...userKeys.all, 'detail', id] as const,
};
```

## 表格开发规范

### TanStack Table 使用

- 使用 `@tanstack/react-table` 进行表格渲染
- 列定义抽离到单独文件：`*TableColumns.tsx`
- 工具栏抽离到单独文件：`*TableToolbar.tsx`
- 操作菜单抽离到单独文件：`*ActionsMenu.tsx`

```
src/pages/User/components/
├── UserTable.tsx           # 表格主体
├── UserTableColumns.tsx    # 列定义
├── UserTableToolbar.tsx    # 工具栏（搜索、筛选）
└── UserActionsMenu.tsx     # 行操作菜单
```

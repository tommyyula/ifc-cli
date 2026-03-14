---
name: feature-design-analyzer
description: |
  业务需求分析与技术设计 Skill。从 Confluence 页面或 Jira Issue 读取需求文档，自动拆分需求、设计模块结构、组件交互、数据结构和 API 接口，输出完整的技术设计文档到 /feature-design 目录。

  当用户提到以下场景时，务必使用此 skill：
  - 需要分析 Confluence 或 Jira 中的需求文档
  - 要创建新的业务页面或功能模块
  - 需要做技术设计、接口设计、数据结构设计
  - 想要拆分需求、划分模块
  - 提到 "需求分析"、"技术设计"、"接口设计"、"新页面"、"新功能" 等关键词
  - 给出了 Confluence 页面 ID 或 Jira Issue ID
---

# Feature Design Analyzer

这个 skill 帮助你从 Confluence/Jira 读取需求，自动生成完整的技术设计文档。

## 工作流程

### 第一步：获取需求内容

根据用户提供的来源获取需求文档：

**从 Confluence 获取：** 使用 `mcp_confluence_getPageContent` 工具，传入 pageId

**从 Jira 获取：** 使用 `mcp_jira_get_issue` 工具，传入 issueIdOrKey

如果用户同时提供了多个来源，全部读取并整合。

### 第二步：需求分析与拆分

阅读需求文档后，进行以下分析：

1. **识别核心功能点**：提取需求中的主要功能
2. **拆分子需求**：将大需求拆分为可独立实现的小需求
3. **识别依赖关系**：分析各子需求之间的依赖
4. **确定优先级**：根据依赖关系和业务重要性排序

### 第三步：生成设计文档

#### 文件夹命名规则（重要）

根据需求来源，使用以下命名格式创建文件夹：

**命名格式**: `{source}-{id}-{shortDescription}`

- **source**: 需求来源，`jira` 或 `wiki`
- **id**: 需求标识符
  - Jira: Issue Key（如 `RP-159`、`AIAG-1325`）
  - Wiki/Confluence: Page ID（如 `124178718`）
- **shortDescription**: 简短的功能描述，使用 camelCase 命名

**示例**:

- Jira RP-159 AI面试控制 → `jira-RP-159-aiInterviewControl`
- Wiki 124178718 人员目录 → `wiki-124178718-peopleDirectory`
- Jira AIAG-1325 面试时长回调 → `jira-AIAG-1325-interviewDurationCallback`

**多来源情况**: 如果同时有 Jira 和 Wiki 来源，优先使用 Jira 作为主标识：

- Jira RP-159 + Wiki 124178718 → `jira-RP-159-aiInterviewControl`

在项目根目录的 `/feature-design/{source}-{id}-{shortDescription}/` 下创建以下文档：

#### 3.1 需求概述文档 (requirements.md)

```markdown
# [功能名称] 需求概述

## 需求来源

- Confluence: [页面链接]
- Jira: [Issue 链接]

## 功能概述

[一段话描述这个功能要做什么]

## 子需求拆分

### 需求 1: [子需求名称]

- **描述**: [详细描述]
- **优先级**: P0/P1/P2
- **依赖**: [依赖的其他需求]
- **验收标准**:
  - [ ] 标准 1
  - [ ] 标准 2

## 非功能性需求

- 性能要求
- 安全要求
- 兼容性要求
```

#### 3.2 模块设计文档 (module-design.md)

```markdown
# [功能名称] 模块设计

## 目录结构

src/ ├── pages/[FeatureName]/ # 页面组件 │ ├── index.tsx # 页面入口 │ ├── components/ # 页面子组件 │ │ ├── [Component]Table.tsx │ │ ├──
[Component]TableColumns.tsx │ │ ├── [Component]TableToolbar.tsx │ │ ├── [Component]Form.tsx │ │ └── [Component]ActionsMenu.tsx │ ├──
hooks/ # 页面专用 Hooks │ │ └── use[Feature].ts │ └── types.ts # 页面类型定义 │ ├── api/[feature-name]/ # API 层 │ ├── index.ts # API 函数 │
└── types.ts # API 类型定义 │ ├── hooks/ │ ├── queries/ # Query Hooks │ │ └── use[Feature]Queries.ts │ └── mutations/ # Mutation Hooks │ └──
use[Feature]Mutations.ts │ ├── lib/validation/ # Zod Schema │ └── [feature].schema.ts │ └── api-mocks/ # Mock 数据 └── [feature].ts

## 模块职责

### 页面层 (pages/)

- 负责页面布局和路由
- 组合子组件
- 管理页面级状态

### 组件层 (components/)

- Table 组件：数据展示
- Form 组件：数据录入
- Toolbar 组件：筛选和操作
- ActionsMenu 组件：行操作

### API 层 (api/)

- 定义 API 请求函数
- 定义请求/响应类型

### Hooks 层 (hooks/)

- Query Hooks：数据查询
- Mutation Hooks：数据变更
```

#### 3.3 组件交互设计 (component-interaction.md)

```markdown
# [功能名称] 组件交互设计

## 组件层级关系

[FeatureName]Page ├── [Feature]TableToolbar │ ├── SearchInput │ ├── FilterSelect │ └── ActionButtons ├── [Feature]Table │ ├── TableHeader
(排序) │ ├── TableBody │ │ └── TableRow │ │ └── [Feature]ActionsMenu │ └── TablePagination └── [Feature]FormDialog └── [Feature]Form

## 数据流向

1. 页面加载 → useQuery 获取列表数据 → Table 渲染
2. 筛选操作 → 更新 queryParams → 重新请求数据
3. 新增/编辑 → 打开 FormDialog → 提交 → useMutation → 刷新列表
4. 删除操作 → 确认弹窗 → useMutation → 刷新列表

## 状态管理

### 服务端状态 (TanStack Query)

- 列表数据
- 详情数据
- 分页信息

### 客户端状态 (useState)

- 弹窗开关
- 选中行
- 筛选条件
```

#### 3.4 数据结构设计 (data-structure.md)

```markdown
# [功能名称] 数据结构设计

## 核心实体

### [EntityName]

| 字段名    | 类型   | 必填 | 说明     |
| --------- | ------ | ---- | -------- |
| id        | string | 是   | 唯一标识 |
| name      | string | 是   | 名称     |
| status    | enum   | 是   | 状态     |
| createdAt | string | 是   | 创建时间 |
| updatedAt | string | 是   | 更新时间 |

## TypeScript 类型定义

// src/api/[feature]/types.ts export interface [Entity] { id: string; name: string; status: [Entity]Status; createdAt: string; updatedAt:
string; }

export enum [Entity]Status { ACTIVE = 'ACTIVE', INACTIVE = 'INACTIVE', }

## Zod Schema

// src/lib/validation/[feature].schema.ts import { z } from 'zod';

export const [entity]Schema = z.object({ name: z.string().min(1, '名称不能为空'), status: z.enum(['ACTIVE', 'INACTIVE']), });

export type [Entity]FormValues = z.infer<typeof [entity]Schema>;
```

#### 3.5 接口设计文档 (api-design.md)

```markdown
# [功能名称] 接口设计

## 接口列表

| 接口     | 方法   | 路径               | 说明     |
| -------- | ------ | ------------------ | -------- |
| 获取列表 | GET    | /api/[feature]     | 分页查询 |
| 获取详情 | GET    | /api/[feature]/:id | 单条查询 |
| 创建     | POST   | /api/[feature]     | 新增记录 |
| 更新     | PUT    | /api/[feature]/:id | 修改记录 |
| 删除     | DELETE | /api/[feature]/:id | 删除记录 |

## 接口详情

### 1. 获取列表

**请求** GET /api/[feature]?page=1&pageSize=10&keyword=xxx

**响应** { "code": 0, "data": { "list": [ { "id": "1", "name": "示例", "status": "ACTIVE", "createdAt": "2024-01-01T00:00:00Z", "updatedAt":
"2024-01-01T00:00:00Z" } ], "total": 100, "page": 1, "pageSize": 10 }, "message": "success" }

### 2. 获取详情

**请求** GET /api/[feature]/:id

**响应** { "code": 0, "data": { "id": "1", "name": "示例", "status": "ACTIVE", "createdAt": "2024-01-01T00:00:00Z", "updatedAt":
"2024-01-01T00:00:00Z" }, "message": "success" }

### 3. 创建

**请求** POST /api/[feature] Content-Type: application/json

{ "name": "示例", "status": "ACTIVE" }

**响应** { "code": 0, "data": { "id": "1" }, "message": "创建成功" }

### 4. 更新

**请求** PUT /api/[feature]/:id Content-Type: application/json

{ "name": "示例更新", "status": "INACTIVE" }

**响应** { "code": 0, "data": null, "message": "更新成功" }

### 5. 删除

**请求** DELETE /api/[feature]/:id

**响应** { "code": 0, "data": null, "message": "删除成功" }
```

### 第四步：与用户确认

生成文档后，向用户展示文档结构，询问：

1. 需求拆分是否合理？
2. 模块划分是否符合预期？
3. 数据结构是否完整？
4. 接口设计是否满足需求？

根据用户反馈进行调整，直到用户确认设计文档。

## 输出规范

### 文件夹命名规则

**强制格式**: `{source}-{id}-{shortDescription}`

| 来源            | source | id 格式                | 示例                             |
| --------------- | ------ | ---------------------- | -------------------------------- |
| Jira            | `jira` | Issue Key (如 RP-159)  | `jira-RP-159-aiInterview`        |
| Confluence/Wiki | `wiki` | Page ID (如 124178718) | `wiki-124178718-peopleDirectory` |

**shortDescription 规则**:

- 使用 camelCase 命名
- 简洁明了，2-4 个单词
- 描述核心功能

**示例**:

```
feature-design/
├── jira-RP-159-aiInterviewControl/
│   ├── requirements.md
│   ├── module-design.md
│   ├── component-interaction.md
│   ├── data-structure.md
│   └── api-design.md
├── wiki-124178718-peopleDirectory/
│   ├── requirements.md
│   ├── module-design.md
│   └── ...
└── jira-AIAG-1325-interviewCallback/
    └── ...
```

### 文件命名

- 文档文件使用 kebab-case 命名（如 `module-design.md`、`api-design.md`）
- 功能目录名使用 `{source}-{id}-{shortDescription}` 格式

### 文档格式

- 使用 Markdown 格式
- 代码块标注语言类型
- 表格对齐整齐

### 内容要求

- 需求描述清晰，无歧义
- 类型定义完整，包含所有字段
- 接口设计包含请求和响应示例
- 组件交互说明数据流向

## 注意事项

1. **遵循项目规范**：生成的设计文档应符合项目现有的代码规范和目录结构
2. **技术栈一致**：使用 React + TypeScript + TanStack Query + shadcn/ui
3. **渐进式设计**：先完成核心功能设计，再扩展边缘场景
4. **可追溯性**：保留需求来源链接，便于后续查阅

## 项目规范参考

在生成设计文档时，请参考以下项目规范文件：

- **项目结构**: `.kiro/steering/project-structure.md` - 了解目录组织方式
- **API 集成**: `.kiro/steering/api-integration.md` - TanStack Query 使用规范
- **表单开发**: `.kiro/steering/form-development.md` - React Hook Form + Zod 规范
- **表格开发**: `.kiro/steering/table-development.md` - TanStack Table 使用规范
- **组件库**: `.kiro/steering/component-library.md` - shadcn/ui 组件使用规范
- **TypeScript 导入**: `.kiro/steering/typescript-imports.md` - 类型导入规范

这些规范确保生成的设计文档与项目现有代码风格保持一致。

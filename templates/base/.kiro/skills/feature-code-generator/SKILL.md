---
name: feature-code-generator
description: |
  功能代码生成与自动化测试 Skill。读取 /feature-design 目录下的技术设计文档，生成符合项目规范的 React + TypeScript 代码，并使用 Chrome DevTools MCP 进行自动化浏览器测试。

  当用户提到以下场景时，务必使用此 skill：
  - 需要根据设计文档生成代码
  - 提到 "生成代码"、"创建页面"、"实现功能" 等关键词
  - 想要把设计文档转换为实际代码
  - 需要自动化测试新创建的页面
  - 提到 feature-design 目录下的文档
  - 设计文档已确认，准备开始编码
---

# Feature Code Generator

这个 skill 读取已确认的技术设计文档，生成符合项目规范的代码，并进行自动化浏览器测试。

## 前置条件

1. `/feature-design/[feature-name]/` 目录下已有完整的设计文档
2. 用户已确认设计文档内容
3. 开发服务器已启动（用于浏览器测试）

## 工作流程概览

1. **第一步**：读取设计文档
2. **第二步**：生成代码文件
3. **第三步**：代码质量检查
4. **第四步**：生成测试用例文档（XMind 兼容格式）
5. **第五步**：自动化浏览器测试
6. **第六步**：更新测试结果并生成报告

---

## 第一步：读取设计文档

从 `/feature-design/[feature-name]/` 目录读取以下文档：

1. `requirements.md` - 了解功能需求和验收标准
2. `module-design.md` - 了解目录结构和模块划分
3. `data-structure.md` - 了解数据类型定义
4. `api-design.md` - 了解接口设计
5. `component-interaction.md` - 了解组件交互逻辑

---

## 第二步：生成代码文件

按照以下顺序生成代码：

### 2.1 类型定义 (Types)

```typescript
// src/api/[feature]/types.ts
// 根据 data-structure.md 生成

export interface [Entity] {
  id: string;
  // ... 其他字段
}

export interface [Entity]ListParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
}

export interface [Entity]ListResponse {
  list: [Entity][];
  total: number;
  page: number;
  pageSize: number;
}
```

### 2.2 API 函数

```typescript
// src/api/[feature]/index.ts
import { httpClient } from '@/lib/http-client';
import type { [Entity], [Entity]ListParams, [Entity]ListResponse } from './types';

export const [feature]Api = {
  getList: (params: [Entity]ListParams) =>
    httpClient.get<[Entity]ListResponse>('/[feature]', { params }),
  getById: (id: string) =>
    httpClient.get<[Entity]>(`/[feature]/${id}`),
  create: (data: Omit<[Entity], 'id' | 'createdAt' | 'updatedAt'>) =>
    httpClient.post<{ id: string }>('/[feature]', data),
  update: (id: string, data: Partial<[Entity]>) =>
    httpClient.put(`/[feature]/${id}`, data),
  delete: (id: string) =>
    httpClient.delete(`/[feature]/${id}`),
};
```

### 2.3 Query Hooks

```typescript
// src/hooks/queries/use[Feature]Queries.ts
import { useQuery } from '@tanstack/react-query';
import { [feature]Api } from '@/api/[feature]';

export const [feature]Keys = {
  all: ['[feature]'] as const,
  lists: () => [...[feature]Keys.all, 'list'] as const,
  list: (params) => [...[feature]Keys.lists(), params] as const,
  details: () => [...[feature]Keys.all, 'detail'] as const,
  detail: (id: string) => [...[feature]Keys.details(), id] as const,
};
```

### 2.4 Mutation Hooks

```typescript
// src/hooks/mutations/use[Feature]Mutations.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { [feature]Api } from '@/api/[feature]';
import { [feature]Keys } from '@/hooks/queries/use[Feature]Queries';
import { toast } from 'sonner';
```

### 2.5 页面组件

根据 component-interaction.md 生成页面组件：

- `src/pages/[FeatureName]/index.tsx` - 页面入口
- `src/pages/[FeatureName]/components/[Feature]Table.tsx` - 表格组件
- `src/pages/[FeatureName]/components/[Feature]TableColumns.tsx` - 列定义
- `src/pages/[FeatureName]/components/[Feature]TableToolbar.tsx` - 工具栏
- `src/pages/[FeatureName]/components/[Feature]Form.tsx` - 表单组件

### 2.6 Mock 数据

```typescript
// src/api-mocks/[feature].ts
import type { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/lms/[feature]',
    method: 'get',
    response: () => ({
      code: 0,
      data: { list: [], total: 0, page: 1, pageSize: 10 },
      message: 'success',
    }),
  },
] as MockMethod[];
```

### 2.7 路由配置

在 `src/routers/index.tsx` 中添加新路由。

---

## 第三步：代码质量检查

生成代码后，执行以下检查：

1. **TypeScript 类型检查**：确保无类型错误
2. **ESLint 检查**：确保代码风格符合规范
3. **导入检查**：确保所有导入路径正确

---

## 第四步：生成测试用例文档

在进行自动化测试之前，必须先生成详细的测试用例文档。测试用例文档采用 XMind 兼容的 Markdown 格式，便于导入 XMind 进行可视化管理。

### 4.1 创建测试用例目录

在 `/feature-design/[feature-name]/case/` 目录下创建 `test-cases.md`

### 4.2 测试用例文档模板

```markdown
# [功能名称] 测试用例 / Test Cases

## 测试信息 / Test Information

- **功能模块 / Feature Module**: [feature-name]
- **创建日期 / Created Date**: YYYY-MM-DD
- **设计文档 / Design Doc**: /feature-design/[feature-name]/
- **测试状态 / Test Status**: 待测试 / Pending

---

## 1. 页面加载测试 / Page Load Tests

### 1.1 首次加载 / Initial Load

- **前置条件 / Precondition**: 开发服务器已启动
- **测试步骤 / Steps**:
  1. 打开浏览器访问页面 URL
  2. 等待页面完全加载
- **预期结果 / Expected**: 页面正常渲染，无控制台错误
- **测试结果 / Result**: ⏳ 待测试

### 1.2 关键元素渲染 / Key Elements Render

- **前置条件 / Precondition**: 页面已加载
- **测试步骤 / Steps**:
  1. 检查页面标题是否显示
  2. 检查主要功能区域是否存在
- **预期结果 / Expected**: 所有关键元素正确渲染
- **测试结果 / Result**: ⏳ 待测试

### 1.3 控制台错误检查 / Console Error Check

- **前置条件 / Precondition**: 页面已加载
- **测试步骤 / Steps**:
  1. 检查是否有 error 级别消息
  2. 检查是否有 warning 级别消息
- **预期结果 / Expected**: 无 error 消息
- **测试结果 / Result**: ⏳ 待测试

---

## 2. 表单交互测试 / Form Interaction Tests

### 2.1 输入框测试 / Input Field Tests

#### 2.1.1 文本输入 / Text Input

- **前置条件 / Precondition**: 输入框可见
- **测试步骤 / Steps**:
  1. 点击输入框获取焦点
  2. 输入测试文本
  3. 验证输入值显示正确
- **测试数据 / Test Data**: "测试文本"
- **预期结果 / Expected**: 输入值正确显示
- **测试结果 / Result**: ⏳ 待测试

#### 2.1.2 空值验证 / Empty Value Validation

- **前置条件 / Precondition**: 输入框为必填项
- **测试步骤 / Steps**:
  1. 保持输入框为空
  2. 触发表单提交
  3. 检查验证错误提示
- **预期结果 / Expected**: 显示必填项错误提示
- **测试结果 / Result**: ⏳ 待测试

### 2.2 选择器测试 / Selector Tests

#### 2.2.1 下拉选择 / Dropdown Select

- **前置条件 / Precondition**: 下拉选择器可见
- **测试步骤 / Steps**:
  1. 点击下拉选择器
  2. 选择一个选项
  3. 验证选中值显示
- **预期结果 / Expected**: 选中值正确显示
- **测试结果 / Result**: ⏳ 待测试

---

## 3. 按钮操作测试 / Button Action Tests

### 3.1 提交按钮 / Submit Button

#### 3.1.1 正常提交 / Normal Submit

- **前置条件 / Precondition**: 表单已填写有效数据
- **测试步骤 / Steps**:
  1. 填写所有必填字段
  2. 点击提交按钮
  3. 等待响应
- **预期结果 / Expected**: 提交成功，显示成功提示
- **测试结果 / Result**: ⏳ 待测试

---

## 4. 数据展示测试 / Data Display Tests

### 4.1 列表展示 / List Display

#### 4.1.1 数据加载 / Data Loading

- **前置条件 / Precondition**: 页面已加载
- **测试步骤 / Steps**:
  1. 等待数据加载完成
  2. 检查列表是否显示数据
- **预期结果 / Expected**: 列表正确显示数据
- **测试结果 / Result**: ⏳ 待测试

### 4.2 分页功能 / Pagination

#### 4.2.1 翻页操作 / Page Navigation

- **前置条件 / Precondition**: 数据超过一页
- **测试步骤 / Steps**:
  1. 点击下一页按钮
  2. 验证数据更新
- **预期结果 / Expected**: 分页正常工作
- **测试结果 / Result**: ⏳ 待测试

---

## 5. 弹窗/对话框测试 / Dialog Tests

### 5.1 模态框 / Modal Dialog

#### 5.1.1 打开弹窗 / Open Dialog

- **前置条件 / Precondition**: 触发按钮可见
- **测试步骤 / Steps**:
  1. 点击触发按钮
  2. 等待弹窗出现
- **预期结果 / Expected**: 弹窗正确显示
- **测试结果 / Result**: ⏳ 待测试

---

## 6. 错误处理测试 / Error Handling Tests

### 6.1 表单验证错误 / Form Validation Error

#### 6.1.1 必填项验证 / Required Field Validation

- **前置条件 / Precondition**: 表单有必填项
- **测试步骤 / Steps**:
  1. 留空必填项
  2. 尝试提交
- **预期结果 / Expected**: 显示必填项错误
- **测试结果 / Result**: ⏳ 待测试

---

## 测试用例统计 / Test Case Statistics

| 类别 / Category | 用例数 / Cases | 通过 / Passed | 失败 / Failed | 待测 / Pending |
| --------------- | -------------- | ------------- | ------------- | -------------- |
| 页面加载        | 3              | 0             | 0             | 3              |
| 表单交互        | X              | 0             | 0             | X              |
| 按钮操作        | X              | 0             | 0             | X              |
| 数据展示        | X              | 0             | 0             | X              |
| 弹窗对话        | X              | 0             | 0             | X              |
| 错误处理        | X              | 0             | 0             | X              |
| **总计**        | **X**          | **0**         | **0**         | **X**          |

---

## XMind 导入说明 / XMind Import Instructions

本文档采用层级 Markdown 格式，可直接导入 XMind：

1. 打开 XMind
2. 选择 "文件" > "导入" > "Markdown"
3. 选择此文件
4. 导入后自动生成思维导图结构

**层级对应关系**:

- `#` 一级标题 → 中心主题
- `##` 二级标题 → 一级分支
- `###` 三级标题 → 二级分支
- `####` 四级标题 → 三级分支
- `-` 列表项 → 子节点

---

_文档生成时间_: YYYY-MM-DD HH:mm:ss
```

### 4.3 根据设计文档定制测试用例

读取 `component-interaction.md` 和 `requirements.md`，根据实际功能定制测试用例：

1. **识别所有用户交互点**：按钮、输入框、选择器、滑块等
2. **识别所有数据展示点**：列表、表格、卡片、详情等
3. **识别所有业务流程**：创建、编辑、删除、查询等
4. **为每个交互点创建测试用例**

### 4.4 测试用例命名规范

```
[模块编号].[功能编号].[用例编号] [用例名称]
例如：2.1.1 文本输入 / Text Input
```

### 4.5 测试结果标记说明

| 标记        | 含义         |
| ----------- | ------------ |
| ⏳ 待测试   | 尚未执行测试 |
| ✅ 通过     | 测试通过     |
| ❌ 失败     | 测试失败     |
| ⚠️ 部分通过 | 部分场景通过 |
| 🔄 需重测   | 需要重新测试 |

---

## 第五步：自动化浏览器测试

使用 Chrome DevTools MCP 进行全面的自动化测试，测试过程基于第四步生成的测试用例文档。

### 5.1 启动开发服务器

```typescript
controlBashProcess({
  action: 'start',
  command: 'npm run dev',
  cwd: '.',
});

// 等待服务器启动完成
getProcessOutput({ terminalId: '<返回的terminalId>' });
```

### 5.2 打开浏览器并导航

```typescript
mcp_chrome_devtools_new_page({
  url: 'http://localhost:3000/[feature-path]',
});

mcp_chrome_devtools_wait_for({
  text: ['预期的页面标题'],
  timeout: 10000,
});

mcp_chrome_devtools_take_snapshot({});
```

### 5.3 按测试用例执行测试

**重要**：测试执行必须严格按照 `test-cases.md` 中定义的用例进行。

**测试执行流程**：

1. 读取 `feature-design/[feature-name]/case/test-cases.md`
2. 按顺序执行每个测试用例
3. 记录测试结果（通过/失败）
4. 更新测试用例文档中的结果标记（⏳ → ✅ 或 ❌）

### 5.4 页面加载验证（对应测试用例 1.x）

```typescript
// 检查控制台错误
mcp_chrome_devtools_list_console_messages({
  types: ['error', 'warn'],
});

// 截图记录
mcp_chrome_devtools_take_screenshot({
  filePath: 'feature-design/[feature-name]/screenshots/01-initial-load.png',
});

// 更新测试用例 1.1, 1.2, 1.3 的结果
```

### 5.5 交互测试流程（对应测试用例 2.x - 5.x）

```typescript
// 表单输入测试
mcp_chrome_devtools_fill({
  uid: '<input-element-uid>',
  value: '测试数据',
  includeSnapshot: true,
});

// 按钮点击测试
mcp_chrome_devtools_click({
  uid: '<button-uid>',
  includeSnapshot: true,
});

// 等待响应
mcp_chrome_devtools_wait_for({
  text: ['成功', 'Success'],
  timeout: 5000,
});

// 截图记录
mcp_chrome_devtools_take_screenshot({
  filePath: 'feature-design/[feature-name]/screenshots/02-after-action.png',
});
```

### 5.6 错误处理测试（对应测试用例 6.x）

```typescript
// 提交空表单验证
mcp_chrome_devtools_click({
  uid: '<submit-button-uid>',
});

// 检查错误提示
mcp_chrome_devtools_take_snapshot({});

// 截图记录
mcp_chrome_devtools_take_screenshot({
  filePath: 'feature-design/[feature-name]/screenshots/03-validation-error.png',
});
```

---

## 第六步：更新测试结果并生成报告

### 6.1 更新测试用例文档

测试完成后，更新 `test-cases.md` 中的所有测试结果：

```markdown
// 将 ⏳ 待测试 更新为实际结果：// ✅ 通过 - 测试通过 // ❌ 失败 - 测试失败，附带失败原因 // ⚠️ 部分通过 - 部分场景通过
```

同时更新测试用例统计表：

```markdown
| 类别     | 用例数 | 通过 | 失败 | 待测 |
| -------- | ------ | ---- | ---- | ---- |
| 页面加载 | 3      | 3    | 0    | 0    |
| 表单交互 | 5      | 4    | 1    | 0    |
| ...      | ...    | ...  | ...  | ...  |
```

### 6.2 生成测试报告

在 `/feature-design/[feature-name]/` 目录下生成 `test-report.md`：

```markdown
# [功能名称] 自动化测试报告 / Automated Test Report

## 测试环境 / Test Environment

- **日期 / Date**: YYYY-MM-DD HH:mm
- **浏览器 / Browser**: Chrome (via Chrome DevTools MCP)
- **页面地址 / Page URL**: http://localhost:3000/[feature-path]
- **测试用例文档 / Test Cases**: /feature-design/[feature-name]/case/test-cases.md

---

## 测试概要 / Test Summary

| 测试类别 | 通过 | 失败 | 总计 |
| -------- | ---- | ---- | ---- |
| 页面加载 | X    | X    | X    |
| 表单交互 | X    | X    | X    |
| 按钮点击 | X    | X    | X    |
| 数据展示 | X    | X    | X    |
| 错误处理 | X    | X    | X    |

**总体结果**: ✅ 通过 / PASSED 或 ❌ 失败 / FAILED

---

## 详细测试结果

[从 test-cases.md 中提取已执行的测试结果]

---

## 测试截图

### 1. 初始加载

![Initial Load](./screenshots/01-initial-load.png)

### 2. 操作后

![After Action](./screenshots/02-after-action.png)

---

## 发现的问题

| #   | 问题描述   | 严重程度 | 状态          |
| --- | ---------- | -------- | ------------- |
| 1   | [问题描述] | 高/中/低 | 待修复/已修复 |

---

## 测试结论

[总结测试结果，说明功能是否可以发布]

---

_报告生成时间_: YYYY-MM-DD HH:mm:ss
```

### 6.3 清理测试环境

```typescript
// 关闭浏览器页面（可选）
mcp_chrome_devtools_close_page({
  pageId: <page-id>
});
```

---

## 代码规范

生成的代码必须遵循以下规范：

### TypeScript 规范

- 使用 `interface` 定义对象类型
- 使用 `import type` 导入纯类型
- 枚举使用普通 `import`，不使用 `import type`

### React 规范

- 使用箭头函数定义组件
- 组件必须设置 `displayName`
- 使用 `React.forwardRef` 包装基础组件

### 样式规范

- 使用 Tailwind CSS 类
- 使用 shadcn/ui 组件
- 使用 CSS 变量定义主题色

### API 规范

- 使用 TanStack Query 管理服务端状态
- Query Keys 使用工厂函数管理
- Mutation 成功后刷新相关查询

---

## 项目规范参考

- **项目结构**: `.kiro/steering/project-structure.md`
- **API 集成**: `.kiro/steering/api-integration.md`
- **表单开发**: `.kiro/steering/form-development.md`
- **表格开发**: `.kiro/steering/table-development.md`
- **组件库**: `.kiro/steering/component-library.md`
- **TypeScript 导入**: `.kiro/steering/typescript-imports.md`

---

## 注意事项

1. **先读后写**：生成代码前，先完整阅读设计文档
2. **增量生成**：按模块逐步生成，每步确认无误后继续
3. **保持一致**：生成的代码风格与项目现有代码保持一致
4. **测试用例先行**：自动化测试前必须先生成测试用例文档
5. **结果同步更新**：每完成一个测试用例立即更新结果标记
6. **错误处理**：如果测试发现问题，立即修复并重新测试

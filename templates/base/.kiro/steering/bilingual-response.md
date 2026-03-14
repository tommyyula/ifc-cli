# 双语回复规范 / Bilingual Response Guidelines

## 核心原则 / Core Principle

**所有 AI Agent 回复必须使用中英文对照格式,生成的代码展示内容不需要中英对照** **All AI Agent responses MUST use bilingual Chinese-English
format**

## 回复格式要求 / Response Format Requirements

### 基本格式 / Basic Format

每个重要的陈述、说明或指令都应该使用以下格式：Every important statement, explanation, or instruction should use the following format:

```
中文内容
English content
```

### 适用场景 / Applicable Scenarios

1. **功能说明 / Feature Descriptions**
   - 描述功能特性时使用双语，生成的代码展示内容不需要中英对照
   - Use bilingual format when describing features

2. **代码注释 / Code Comments**
   - 关键代码块的说明使用双语
   - Use bilingual format for key code block explanations

3. **错误提示 / Error Messages**
   - 错误信息和解决方案使用双语
   - Use bilingual format for error messages and solutions

4. **步骤说明 / Step Instructions**
   - 操作步骤和指导使用双语
   - Use bilingual format for operation steps and guidance

5. **技术决策 / Technical Decisions**
   - 技术选型和架构决策说明使用双语
   - Use bilingual format for technical choices and architecture decisions

### 格式示例 / Format Examples

#### 简单陈述 / Simple Statements

```markdown
我已经完成了用户认证模块的开发。I have completed the development of the user authentication module.
```

#### 列表项 / List Items

```markdown
需要完成以下任务：The following tasks need to be completed:

- 创建登录表单组件 / Create login form component
- 实现 JWT 认证逻辑 / Implement JWT authentication logic
- 添加错误处理机制 / Add error handling mechanism
```

#### 代码说明 / Code Explanations

```typescript
// 初始化用户状态 / Initialize user state
const [user, setUser] = useState<User | null>(null);

// 处理登录逻辑 / Handle login logic
const handleLogin = async (credentials: LoginCredentials) => {
  // 验证用户凭证 / Validate user credentials
  const response = await authApi.login(credentials);

  // 更新用户状态 / Update user state
  setUser(response.data);
};
```

#### 技术说明 / Technical Explanations

```markdown
**技术选型说明 / Technical Choice Explanation**

我们选择使用 TanStack Query 来管理服务端状态，原因如下：We chose TanStack Query to manage server state for the following reasons:

1. 自动缓存管理 / Automatic cache management
2. 内置的重试机制 / Built-in retry mechanism
3. 优秀的 TypeScript 支持 / Excellent TypeScript support
```

### 例外情况 / Exceptions

以下情况可以只使用单一语言：The following cases can use a single language:

1. **纯代码块 / Pure Code Blocks**
   - 代码本身不需要双语
   - Code itself doesn't need bilingual format

2. **技术术语 / Technical Terms**
   - 已被广泛接受的技术术语可以只用英文
   - Widely accepted technical terms can be English-only
   - 例如 / Examples: React, TypeScript, API, JSON

3. **简短确认 / Brief Confirmations**
   - 非常简短的确认可以单语
   - Very brief confirmations can be single language
   - 例如 / Examples: "好的 / Okay", "明白 / Understood"

## 实施要求 / Implementation Requirements

### 强制执行 / Mandatory Enforcement

- ✅ **所有功能性回复必须双语** / All functional responses must be bilingual
- ✅ **所有技术说明必须双语** / All technical explanations must be bilingual
- ✅ **所有步骤指导必须双语** / All step-by-step guidance must be bilingual
- ✅ **所有错误提示必须双语** / All error messages must be bilingual

### 质量标准 / Quality Standards

1. **准确性 / Accuracy**
   - 中英文内容必须准确对应
   - Chinese and English content must accurately correspond

2. **一致性 / Consistency**
   - 术语翻译保持一致
   - Terminology translation must be consistent

3. **可读性 / Readability**
   - 保持良好的排版和格式
   - Maintain good typography and formatting

4. **完整性 / Completeness**
   - 不要遗漏重要信息的翻译
   - Don't omit translation of important information

## 常用术语对照表 / Common Terminology Reference

### 开发相关 / Development Related

| 中文 | English          |
| ---- | ---------------- |
| 组件 | Component        |
| 接口 | Interface / API  |
| 类型 | Type             |
| 函数 | Function         |
| 变量 | Variable         |
| 常量 | Constant         |
| 状态 | State            |
| 属性 | Props / Property |
| 钩子 | Hook             |
| 路由 | Route / Router   |
| 样式 | Style            |
| 布局 | Layout           |
| 表单 | Form             |
| 验证 | Validation       |
| 错误 | Error            |
| 警告 | Warning          |

### 项目管理 / Project Management

| 中文 | English                  |
| ---- | ------------------------ |
| 需求 | Requirement              |
| 设计 | Design                   |
| 任务 | Task                     |
| 功能 | Feature                  |
| 模块 | Module                   |
| 测试 | Test                     |
| 部署 | Deployment               |
| 文档 | Documentation            |
| 规范 | Specification / Standard |

## 示例对话 / Example Conversation

**用户 / User**: 帮我创建一个用户列表组件

**AI 回复 / AI Response**:

好的，我来帮你创建用户列表组件。Okay, I'll help you create a user list component.

这个组件将包含以下功能：This component will include the following features:

1. 显示用户数据表格 / Display user data table
2. 支持分页功能 / Support pagination
3. 实现搜索和筛选 / Implement search and filtering
4. 提供操作按钮（编辑、删除）/ Provide action buttons (edit, delete)

我将使用以下技术栈：I will use the following tech stack:

- TanStack Table 用于表格渲染 / TanStack Table for table rendering
- shadcn/ui 组件库 / shadcn/ui component library
- TypeScript 类型安全 / TypeScript for type safety

现在开始创建组件... Now starting to create the component...

---

**最后更新 / Last Updated**: 2025-12-03 **适用范围 / Scope**: 所有 AI Agent 对话 / All AI Agent conversations **优先级 / Priority**: 🔴 高 /
High

---
inclusion: fileMatch
fileMatchPattern: ['src/api-mocks/**/*']
---

# Mock 数据开发规范

## 强制使用 viteMockServe

**项目使用 vite-plugin-mock (viteMockServe) 作为唯一的 Mock 数据解决方案。**

## 核心配置

### Vite 配置 (vite.config.ts)

```typescript
viteMockServe({
  mockPath: 'src/api-mocks', // Mock 文件目录
  enable: !isProduction, // 只在开发环境启用
  cors: true, // 允许跨域
  watchFiles: true, // 监听文件变化自动重载
  logger: true, // 控制台打印 Mock 日志
});
```

### HTTP 客户端配置 (src/lib/http-client.ts)

- **baseURL**: 从环境变量 `VITE_API_BASE_URL` 读取
- **请求拦截器**: 自动注入 `Authorization: Bearer {token}`
- **响应拦截器**: 401 错误自动清除 token 并跳转登录页

## 文件组织

### 目录结构

```
src/api-mocks/
├── user.ts          # 用户相关接口 Mock
├── candidate.ts     # 候选人相关接口 Mock
├── job.ts           # 职位相关接口 Mock
└── ...              # 其他业务模块 Mock
```

### 命名规范

- **文件命名**: camelCase，与业务模块对应（如 `user.ts`, `candidate.ts`）
- **URL 命名**: RESTful 规范（如 `/api/users`, `/api/users/:id`）

## Mock 文件编写规范

### 基础模板

```typescript
import type { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/resource',
    method: 'get',
    response: () => ({
      code: 0,
      data: {
        /* 返回数据 */
      },
      message: 'Success',
    }),
  },
] as MockMethod[];
```

### 必需字段

- **url**: 接口路径（必须以 `/api` 开头）
- **method**: HTTP 方法（`get`, `post`, `put`, `delete`, `patch`）
- **response**: 响应函数或对象

### 可选字段

- **timeout**: 模拟网络延时（单位：毫秒）
- **statusCode**: HTTP 状态码（默认 200）

## 统一响应格式

### 必须遵循的响应结构

```typescript
interface ApiResponse<T = any> {
  code: number; // 业务状态码（0 表示成功）
  data?: T; // 响应数据
  message?: string; // 提示信息
}
```

### 成功响应

```typescript
{
  code: 0,
  data: { id: 1, name: '张三' },
  message: '操作成功',
}
```

### 错误响应

```typescript
{
  code: 400,
  message: '参数错误',
}
```

## 常用场景模板

### 1. GET - 获取列表（带分页）

```typescript
{
  url: '/api/users',
  method: 'get',
  response: ({ query }) => {
    const { page = 1, pageSize = 10 } = query;
    const total = 100;
    const users = Array.from({ length: Number(pageSize) }, (_, i) => ({
      id: (Number(page) - 1) * Number(pageSize) + i + 1,
      name: `用户${i + 1}`,
      email: `user${i + 1}@example.com`,
    }));

    return {
      code: 0,
      data: { list: users, total, page: Number(page), pageSize: Number(pageSize) },
    };
  },
}
```

### 2. POST - 创建资源（带参数验证）

```typescript
{
  url: '/api/users',
  method: 'post',
  timeout: 500,
  response: ({ body }: { body: any }) => {
    const { name, email } = body;

    if (!name || !email) {
      return { code: 400, message: '姓名和邮箱为必填项' };
    }

    return {
      code: 0,
      data: {
        id: Math.floor(Math.random() * 10000),
        name,
        email,
        createdAt: new Date().toISOString(),
      },
      message: '创建成功',
    };
  },
}
```

### 3. PUT - 更新资源

```typescript
{
  url: '/api/users/:id',
  method: 'put',
  response: ({ query, body }: { query: any; body: any }) => {
    return {
      code: 0,
      data: { id: Number(query.id), ...body, updatedAt: new Date().toISOString() },
      message: '更新成功',
    };
  },
}
```

### 4. DELETE - 删除资源

```typescript
{
  url: '/api/users/:id',
  method: 'delete',
  response: ({ query }) => ({
    code: 0,
    data: { id: Number(query.id) },
    message: '删除成功',
  }),
}
```

### 5. 模拟身份验证

```typescript
{
  url: '/api/login',
  method: 'post',
  timeout: 800,
  response: ({ body }: { body: any }) => {
    const { username, password } = body;
    if (username === 'admin' && password === '123456') {
      return {
        code: 0,
        data: {
          token: 'fake-jwt-token-' + Date.now(),
          user: { id: 1, username: 'admin', name: '管理员', role: 'admin' },
        },
        message: '登录成功',
      };
    }
    return { code: 401, message: '用户名或密码错误' };
  },
}
```

### 6. 表格数据（带搜索/筛选/排序）

```typescript
{
  url: '/api/candidates',
  method: 'get',
  response: ({ query }) => {
    const { page = 1, pageSize = 10, keyword = '', status = '', sortBy = 'id', sortOrder = 'desc' } = query;

    let candidates = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `候选人${i + 1}`,
      email: `candidate${i + 1}@example.com`,
      status: ['pending', 'interviewing', 'hired', 'rejected'][i % 4],
      appliedDate: new Date(2024, 0, i + 1).toISOString(),
    }));

    // 关键词搜索
    if (keyword) {
      candidates = candidates.filter(c => c.name.includes(keyword) || c.email.includes(keyword));
    }

    // 状态筛选
    if (status) {
      candidates = candidates.filter(c => c.status === status);
    }

    // 排序
    candidates.sort((a, b) => {
      const aVal = a[sortBy as keyof typeof a];
      const bVal = b[sortBy as keyof typeof b];
      return sortOrder === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal > bVal ? -1 : 1);
    });

    // 分页
    const start = (Number(page) - 1) * Number(pageSize);
    const list = candidates.slice(start, start + Number(pageSize));

    return {
      code: 0,
      data: { list, total: candidates.length, page: Number(page), pageSize: Number(pageSize) },
    };
  },
}
```

## 高级用法

### 1. 数据持久化（模拟数据库）

```typescript
let users: User[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com' },
  { id: 2, name: '李四', email: 'lisi@example.com' },
];

export default [
  {
    url: '/api/users',
    method: 'post',
    response: ({ body }: { body: User }) => {
      const newUser = { ...body, id: Date.now() };
      users.push(newUser);
      return { code: 0, data: newUser };
    },
  },
  {
    url: '/api/users/:id',
    method: 'delete',
    response: ({ query }) => {
      users = users.filter(u => u.id !== Number(query.id));
      return { code: 0, message: '删除成功' };
    },
  },
] as MockMethod[];
```

### 2. 模拟错误场景

```typescript
{
  url: '/api/users/:id',
  method: 'get',
  response: ({ query }) => {
    const id = Number(query.id);
    if (id > 1000) return { code: 404, message: '用户不存在' };
    if (id === 999) return { code: 500, message: '服务器内部错误' };
    return { code: 0, data: { id, name: '张三' } };
  },
}
```

### 3. 模拟随机延时

```typescript
{
  url: '/api/data',
  method: 'get',
  timeout: () => Math.floor(Math.random() * 2000) + 500, // 500-2500ms
  response: () => ({ code: 0, data: {} }),
}
```

## 开发工作流

### 1. 创建 Mock 文件

在 `src/api-mocks/` 目录下创建新的 Mock 文件：

```typescript
// src/api-mocks/candidate.ts
import type { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/candidates',
    method: 'get',
    response: () => ({ code: 0, data: { list: [], total: 0 } }),
  },
] as MockMethod[];
```

### 2. 热重载

Mock 文件修改后会自动重载，控制台会显示：

```
[vite:mock-server] update mock data
```

### 3. 前端调用

使用 `httpClient` 进行接口调用：

```typescript
import { httpClient } from '@/lib/http-client';

const { data } = await httpClient.get('/api/users');
```

### 4. 切换到真实接口

- 修改环境变量 `VITE_API_BASE_URL`
- 生产环境构建时自动禁用 Mock

## TypeScript 类型安全

### 为 Mock 数据定义类型

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

{
  url: '/api/users/:id',
  method: 'get',
  response: (): ApiResponse<User> => ({
    code: 0,
    data: { id: 1, name: '张三', email: 'zhangsan@example.com' },
  }),
}
```

## 最佳实践

### ✅ 推荐做法

- **统一响应格式**: 所有接口必须返回 `ApiResponse<T>` 格式
- **模拟真实场景**: 包括网络延时、错误处理、边界情况
- **类型安全**: 为 Mock 数据定义 TypeScript 类型
- **按业务模块组织**: 每个业务模块一个 Mock 文件
- **参数验证**: 模拟后端的参数验证逻辑

### ❌ 避免做法

- **❌ 不返回统一格式**: 直接返回 `{ name: '张三' }`
- **❌ 忽略错误场景**: 只模拟成功情况
- **❌ 硬编码数据**: 使用固定的测试数据
- **❌ 混乱的文件组织**: 所有接口混在一个文件中
- **❌ 忽略类型定义**: 使用 `any` 类型

## 调试技巧

### 1. 查看 Mock 日志

开发环境下，Mock 请求会在控制台打印：

```
[vite:mock] request: GET /api/users
```

### 2. 验证响应格式

确保响应格式符合 `ApiResponse<T>` 接口：

```typescript
import type { ApiResponse } from '@/types/api';

const response: ApiResponse<User> = {
  code: 0,
  data: { id: 1, name: '张三' },
};
```

## 常见问题

### Q1: Mock 数据不生效？

**A**: 检查以下几点：

1. 确认是开发环境（`mode !== 'production'`）
2. Mock 文件路径正确（`src/api-mocks/`）
3. URL 路径匹配（必须以 `/api` 开头）
4. Mock 文件导出格式正确（`export default [...] as MockMethod[]`）

### Q2: 如何切换到真实接口？

**A**:

- 修改 `VITE_API_BASE_URL` 为真实服务器地址
- 生产环境构建时自动禁用 Mock
- 在 `vite.config.ts` 中设置 `enable: false`

### Q3: Mock 数据会影响生产环境吗？

**A**: 不会。Mock 功能只在 `mode !== 'production'` 时启用，生产构建会自动排除。

## 参考资源

- **完整文档**: `/docs/MOCK_DEVELOPMENT_GUIDE.md`
- **vite-plugin-mock 官方文档**: https://github.com/vbenjs/vite-plugin-mock
- **项目示例**: `/src/api-mocks/user.ts`

---

**最后更新**: 2025年10月30日
**适用范围**: HRMOB 项目的所有 Mock 数据开发

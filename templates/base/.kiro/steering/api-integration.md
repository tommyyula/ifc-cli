---
inclusion: always
---

# API 集成规范 - TanStack Query 版本

## 核心理念

**强制使用 TanStack Query**：所有异步数据请求必须使用 TanStack Query（React Query）进行管理，不再直接使用 axios 或 fetch。TanStack Query 专门用于管理服务端状态，提供缓存、同步、更新等强大功能。

## Mock 数据开发

项目使用 **vite-plugin-mock (viteMockServe)** 作为开发环境的 Mock 数据解决方案。

### 快速指南

- **Mock 文件目录**: `src/api-mocks/`
- **启用条件**: 仅在开发环境（`mode !== 'production'`）
- **配置文件**: `vite.config.ts`
- **详细规范**: 查看 [mock-development.mdc](mdc:mock-development.mdc) 和 `/docs/MOCK_DEVELOPMENT_GUIDE.md`

### Mock 数据统一响应格式

```typescript
interface ApiResponse<T = any> {
  code: number; // 业务状态码（0 表示成功）
  data?: T; // 响应数据
  message?: string; // 提示信息
}
```

### Mock 文件示例

```typescript
// src/api-mocks/user.ts
import type { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/users',
    method: 'get',
    response: () => ({
      code: 0,
      data: { list: [], total: 0 },
    }),
  },
] as MockMethod[];
```

### 开发流程

1. 在 `src/api-mocks/` 创建 Mock 文件
2. Mock 文件会自动热重载
3. 使用 `httpClient` 调用接口（自动使用 Mock 数据）
4. 生产环境构建时自动禁用 Mock

**详细文档**: 查看 [Mock 开发规范](mdc:mock-development.mdc) 了解完整用法。

## 项目结构

### API 文件组织

```
src/
├── api/                    # API 函数定义
│   ├── candidates/        # 候选人相关 API 函数
│   ├── job/              # 职位相关 API 函数
│   └── auth/             # 认证相关 API 函数
├── hooks/                 # TanStack Query Hooks
│   ├── queries/          # useQuery hooks
│   ├── mutations/        # useMutation hooks
│   └── infinite/         # useInfiniteQuery hooks
└── types/                # TypeScript 类型定义
    └── api.ts           # API 响应类型
```

### 必需依赖

```json
{
  "dependencies": {
    "@tanstack/react-query": "^5.0.0",
    "@tanstack/react-query-devtools": "^5.0.0",
    "axios": "^1.0.0"
  }
}
```

## 基础配置

### QueryClient 配置

```typescript
// src/lib/react-query.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (原 cacheTime)
      retry: 3,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});
```

### 应用程序根组件配置

```typescript
// src/main.tsx 或 src/App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourAppContent />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

## API 开发模式

### 1. 基础 HTTP 客户端

```typescript
// src/lib/http-client.ts
import axios from 'axios';

// 保留 axios 作为底层 HTTP 客户端，但不直接在组件中使用
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// 请求拦截器
httpClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// 响应拦截器
httpClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // 处理认证失效
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### 2. API 函数定义

```typescript
// src/api/users.ts
import { httpClient } from '@/lib/http-client';

// 标准 API 响应类型
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
  success: boolean;
}

// 业务数据类型
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// API 函数 - 仅定义数据获取逻辑，不包含缓存管理
export const userApi = {
  // 获取用户信息
  getUser: async (userId: string): Promise<User> => {
    const response = await httpClient.get<ApiResponse<User>>(`/users/${userId}`);
    if (response.code !== 0) {
      throw new Error(response.data.message);
    }
    return response.data;
  },

  // 获取用户列表
  getUsers: async (
    params: { page?: number; limit?: number } = {}
  ): Promise<{
    users: User[];
    total: number;
    hasMore: boolean;
  }> => {
    const response = await httpClient.get<
      ApiResponse<{
        list: User[];
        total: number;
        hasMore: boolean;
      }>
    >('/users', { params });

    if (response.code !== 0) {
      throw new Error(response.data.message);
    }

    return {
      users: response.data.list,
      total: response.data.total,
      hasMore: response.data.hasMore,
    };
  },

  // 更新用户信息
  updateUser: async (userId: string, userData: Partial<User>): Promise<User> => {
    const response = await httpClient.put<ApiResponse<User>>(`/users/${userId}`, userData);
    if (response.code !== 0) {
      throw new Error(response.data.message);
    }
    return response.data;
  },

  // 删除用户
  deleteUser: async (userId: string): Promise<void> => {
    const response = await httpClient.delete<ApiResponse<null>>(`/users/${userId}`);
    if (response.code !== 0) {
      throw new Error(response.data.message);
    }
  },
};
```

### 3. Query Hooks（数据查询）

```typescript
// src/hooks/queries/useUsers.ts
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { userApi } from '@/api/users';

// 查询键工厂 - 统一管理查询键
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

// 获取单个用户
export const useUser = (userId: string) => {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => userApi.getUser(userId),
    enabled: !!userId, // 仅当 userId 存在时才执行查询
    staleTime: 5 * 60 * 1000, // 5分钟内数据不会标记为过期
  });
};

// 获取用户列表
export const useUsers = (params: { page?: number; limit?: number } = {}) => {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userApi.getUsers(params),
    placeholderData: previousData => previousData, // 保持前一次数据作为占位
  });
};

// 无限滚动用户列表
export const useInfiniteUsers = (baseParams: { limit?: number } = {}) => {
  return useInfiniteQuery({
    queryKey: [...userKeys.lists(), 'infinite', baseParams],
    queryFn: ({ pageParam = 1 }) => userApi.getUsers({ ...baseParams, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.hasMore ? allPages.length + 1 : undefined;
    },
    getPreviousPageParam: (firstPage, allPages) => {
      return allPages.length > 1 ? allPages.length - 1 : undefined;
    },
  });
};
```

### 4. Mutation Hooks（数据变更）

```typescript
// src/hooks/mutations/useUserMutations.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner'; // 或其他通知库
import { userApi } from '@/api/users';
import { userKeys } from '@/hooks/queries/useUsers';

// 更新用户信息
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, userData }: { userId: string; userData: Partial<User> }) => userApi.updateUser(userId, userData),

    onSuccess: (updatedUser, variables) => {
      // 更新单个用户缓存
      queryClient.setQueryData(userKeys.detail(variables.userId), updatedUser);

      // 更新用户列表缓存
      queryClient.setQueriesData({ queryKey: userKeys.lists() }, (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          users: oldData.users.map((user: User) => (user.id === variables.userId ? updatedUser : user)),
        };
      });

      // 显示成功提示
      toast.success('用户信息更新成功');
    },

    onError: (error: Error) => {
      toast.error(`更新失败: ${error.message}`);
    },
  });
};

// 删除用户
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.deleteUser,

    onSuccess: (_, deletedUserId) => {
      // 从所有相关查询中移除该用户
      queryClient.removeQueries({ queryKey: userKeys.detail(deletedUserId) });

      // 更新列表缓存
      queryClient.setQueriesData({ queryKey: userKeys.lists() }, (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          users: oldData.users.filter((user: User) => user.id !== deletedUserId),
          total: oldData.total - 1,
        };
      });

      toast.success('用户删除成功');
    },

    onError: (error: Error) => {
      toast.error(`删除失败: ${error.message}`);
    },
  });
};

// 乐观更新示例
export const useOptimisticUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, userData }: { userId: string; userData: Partial<User> }) => userApi.updateUser(userId, userData),

    onMutate: async ({ userId, userData }) => {
      // 取消相关的查询以避免冲突
      await queryClient.cancelQueries({ queryKey: userKeys.detail(userId) });

      // 保存之前的数据以便回滚
      const previousUser = queryClient.getQueryData(userKeys.detail(userId));

      // 乐观更新
      queryClient.setQueryData(userKeys.detail(userId), (oldData: User) => ({
        ...oldData,
        ...userData,
      }));

      return { previousUser, userId };
    },

    onError: (error, variables, context) => {
      // 回滚到之前的数据
      if (context?.previousUser) {
        queryClient.setQueryData(userKeys.detail(context.userId), context.previousUser);
      }
      toast.error(`更新失败: ${error.message}`);
    },

    onSettled: (data, error, variables) => {
      // 重新获取数据确保一致性
      queryClient.invalidateQueries({ queryKey: userKeys.detail(variables.userId) });
    },
  });
};
```

### 5. 组件中的使用模式

```typescript
// src/components/UserProfile.tsx
import { FC } from 'react';
import { useUser, useUpdateUser } from '@/hooks/queries/useUsers';
import { useUpdateUser } from '@/hooks/mutations/useUserMutations';
import { Button } from '@/components/ui/button';

interface UserProfileProps {
  userId: string;
}

const UserProfile: FC<UserProfileProps> = ({ userId }) => {
  const { data: user, isPending, error, isError } = useUser(userId);
  const updateUserMutation = useUpdateUser();

  const handleUpdateUser = () => {
    updateUserMutation.mutate({
      userId,
      userData: { name: 'New Name' },
    });
  };

  // 加载状态
  if (isPending) return <div>Loading user...</div>;

  // 错误状态
  if (isError) return <div>Error: {error?.message}</div>;

  // 没有数据
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <Button
        onClick={handleUpdateUser}
        disabled={updateUserMutation.isPending}
      >
        {updateUserMutation.isPending ? 'Updating...' : 'Update User'}
      </Button>
    </div>
  );
};
```

## 高级用法

### 1. 条件查询

```typescript
// 仅在用户登录时执行查询
const useUserProfile = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: userKeys.detail(user?.id ?? ''),
    queryFn: () => userApi.getUser(user!.id),
    enabled: !!user?.id, // 仅当用户ID存在时才执行
  });
};
```

### 2. 依赖查询

```typescript
// 先获取用户，再获取用户的详细信息
const useUserWithDetails = (userId: string) => {
  const { data: user } = useUser(userId);

  const { data: userDetails } = useQuery({
    queryKey: ['userDetails', user?.id],
    queryFn: () => fetchUserDetails(user!.id),
    enabled: !!user?.id, // 依赖用户数据
  });

  return { user, userDetails };
};
```

### 3. 并行查询

```typescript
import { useQueries } from '@tanstack/react-query';

const useMultipleUsers = (userIds: string[]) => {
  return useQueries({
    queries: userIds.map(id => ({
      queryKey: userKeys.detail(id),
      queryFn: () => userApi.getUser(id),
    })),
  });
};
```

### 4. 手动触发查询

```typescript
const ManualFetchComponent = () => {
  const { data, refetch, isRefetching } = useUsers(
    { page: 1 },
    { enabled: false } // 禁止自动执行
  );

  return (
    <div>
      <Button onClick={() => refetch()} disabled={isRefetching}>
        {isRefetching ? 'Refreshing...' : 'Load Users'}
      </Button>
      {data && <UserList users={data.users} />}
    </div>
  );
};
```

## 错误处理

### 1. 全局错误处理

```typescript
// src/lib/react-query.ts
import { QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        // 对于 4xx 错误不重试
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      onError: (error: any) => {
        // 全局错误提示
        const message = error?.response?.data?.message || error.message || '请求失败';
        toast.error(message);
      },
    },
    mutations: {
      onError: (error: any) => {
        const message = error?.response?.data?.message || error.message || '操作失败';
        toast.error(message);
      },
    },
  },
});
```

### 2. React Error Boundary 集成

```typescript
// src/components/QueryErrorBoundary.tsx
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';

function QueryErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallbackRender={({ resetErrorBoundary }) => (
            <div>
              <p>Something went wrong!</p>
              <button onClick={resetErrorBoundary}>Try again</button>
            </div>
          )}
        >
          {children}
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
```

## 性能优化

### 1. 预获取数据

```typescript
// 在路由切换前预获取数据
import { useQueryClient } from '@tanstack/react-query';

const prefetchUser = (userId: string) => {
  const queryClient = useQueryClient();

  return queryClient.prefetchQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => userApi.getUser(userId),
    staleTime: 5 * 60 * 1000,
  });
};
```

### 2. Select 选择器优化

```typescript
// 只选择需要的字段，减少重新渲染
const useUserName = (userId: string) => {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => userApi.getUser(userId),
    select: user => user.name, // 只返回用户名
  });
};
```

### 3. 结构化共享优化

```typescript
// TanStack Query 自动进行结构化共享，无需手动优化
// 但可以通过 select 进一步优化
const useUserProfile = (userId: string) => {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => userApi.getUser(userId),
    select: data => ({
      displayName: data.name,
      avatar: data.avatar,
      // 只返回展示所需的字段
    }),
  });
};
```

## 开发工具和调试

### 1. React Query Devtools

```typescript
// 开发环境启用调试工具
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourApp />
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
```

### 2. 查询键工厂模式

```typescript
// 统一管理查询键，便于缓存管理和调试
export const queryKeys = {
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: any) => [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
  jobs: {
    all: ['jobs'] as const,
    lists: () => [...queryKeys.jobs.all, 'list'] as const,
    list: (filters: any) => [...queryKeys.jobs.lists(), filters] as const,
  },
};
```

## 迁移指南

### 从传统 axios 迁移到 TanStack Query

**❌ 旧模式（禁止使用）**

```typescript
// 不要这样写
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);
```

**✅ 新模式（必须使用）**

```typescript
// 推荐写法
const { data: users, isPending, error } = useQuery({
  queryKey: ['users'],
  queryFn: () => userApi.getUsers(),
});

if (isPending) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
return <UserList users={users} />;
```

## 安全性

- 使用 HTTPS 进行 API 调用
- JWT 认证在 HTTP 客户端拦截器中统一处理
- 敏感数据不在客户端长期缓存（使用较短的 staleTime）
- 用户登出时清除所有查询缓存

## 最佳实践总结

1. **查询键管理**：使用工厂函数统一管理查询键
2. **错误处理**：在全局和组件级别都要有错误处理
3. **加载状态**：使用 TanStack Query 提供的状态而非自定义状态
4. **数据同步**：充分利用缓存失效和乐观更新
5. **性能优化**：合理使用 select、预获取和结构化共享
6. **开发体验**：启用 DevTools 进行调试
7. **类型安全**：完整的 TypeScript 类型定义

---
inclusion: always
---

## 2. 导入规则矩阵

### 规则 1: 导入纯类型（Interface/Type Alias）

```typescript
// ✅ 推荐：使用 import type（编译后会被移除，减小bundle）
import type { User, ApiResponse } from './types';

// ⚠️ 可以但不推荐：使用普通 import（bundle 会稍大）
import { User, ApiResponse } from './types';

// ❌ 错误：类型不能作为值使用
import { User } from './types';
const user: User = new User(); // 错误：User 不是构造函数
```

**最佳实践**:

- 对于 interface 和 type alias，**始终使用 `import type`**
- ESLint 规则：`@typescript-eslint/consistent-type-imports: 'error'`

---

### 规则 2: 导入枚举（Enum）⚠️ 重点关注

```typescript
// ✅ 正确：使用普通 import（获得类型 + 运行时值）
import { TaskType, TaskStatus } from './types';

// 可以作为类型使用
const type: TaskType = TaskType.TEXT;

// 可以作为值使用
if (task.type === TaskType.TEXT) {
}
Object.values(TaskType); // ['TEXT', 'UPLOAD', ...]

// ❌ 错误：使用 import type（只获得类型，丢失运行时值）
import type { TaskType, TaskStatus } from './types';

const type: TaskType = TaskType.TEXT; // ❌ 错误：TaskType 不存在（运行时）
if (task.type === TaskType.TEXT) {
} // ❌ 错误：TaskType 不存在（运行时）
```

**关键规则**:

- **枚举必须使用普通 `import`，不能使用 `import type`**
- 枚举在运行时需要作为对象存在，`import type` 会导致运行时值丢失

---

### 规则 3: 导入类（Class）

```typescript
// ✅ 正确：使用普通 import
import { UserModel } from './models';

// 作为类型
const user: UserModel = { name: 'John' };

// 作为值（构造函数）
const instance = new UserModel();

// ⚠️ 使用 import type 仅在不需要实例化时
import type { UserModel } from './models';
const user: UserModel = { name: 'John' }; // ✅ 可以作为类型
const instance = new UserModel(); // ❌ 错误：UserModel 不存在
```

---

### 规则 4: 混合导入

```typescript
// ✅ 正确：分离类型导入和值导入（推荐）
import type { User, ApiResponse } from './types';
import { TaskType, TaskStatus, userApi } from './api';

// ⚠️ 可以但不推荐：混合导入
import { User, TaskType, userApi } from './api';
```

**最佳实践**:

- **类型** 使用 `import type`
- **枚举、类、函数、常量** 使用普通 `import`

---

## 3. 重新导出（Re-export）规则

### 规则 5: 重新导出纯类型

```typescript
// ✅ 方式 1：直接重新导出（推荐）
export type { User, ApiResponse } from './types';

// ✅ 方式 2：导入后再导出
import type { User, ApiResponse } from './types';
export type { User, ApiResponse };
```

---

### 规则 6: 重新导出枚举 ⚠️ 常见错误来源

```typescript
// ✅ 方式 1：直接重新导出（推荐，最简洁）
export { TaskType, TaskStatus } from './types';

// ✅ 方式 2：导入后再导出（适合需要在当前文件使用的情况）
import { TaskType, TaskStatus } from './types';
export { TaskType, TaskStatus };

// ❌ 错误：使用 import type 再导出（会丢失运行时值）
import type { TaskType, TaskStatus } from './types';
export { TaskType, TaskStatus }; // ❌ 编译错误或运行时错误

// ❌ 错误：使用 export type 重新导出枚举（只导出类型，丢失值）
export type { TaskType, TaskStatus } from './types';

// ❌ 错误：混淆导出（常见错误模式）
import type { TaskType } from './types';
export type { TaskType }; // 只有类型
export { TaskType as TaskTypeEnum } from './types'; // 尝试导出值，但前面已经 import type
```

**关键规则**:

- **枚举重新导出必须使用 `export { }`，不能使用 `export type { }`**
- **如果需要在当前文件使用，必须先用普通 `import` 导入**

---

### 规则 7: 重新导出混合内容

```typescript
// ✅ 正确：分离类型和值的重新导出（推荐）
export type { User, ApiResponse } from './types';
export { TaskType, TaskStatus, userApi } from './api';

// ⚠️ 可以但不推荐：混合重新导出
export { User, TaskType, userApi } from './api';
```

---

## 4. 完整实战示例

### 场景：创建类型定义模块并重新导出

#### ❌ 错误示例（会导致运行时错误）

```typescript
// src/modules/task/types.ts
import type { TaskType, TaskStatus } from '@/shared/types'; // ❌ 错误

export interface TaskItem {
  type: TaskType;
  status: TaskStatus;
}

export { TaskType, TaskStatus }; // ❌ 编译错误或运行时丢失值
```

```typescript
// src/api/task.ts
import { TaskType } from '@/modules/task/types'; // ❌ 运行时找不到 TaskType

if (task.type === TaskType.TEXT) {
} // ❌ 运行时错误
```

---

#### ✅ 正确示例 1：直接重新导出（推荐）

```typescript
// src/modules/task/types.ts
// 【推荐】直接重新导出，最简洁
export { TaskType, TaskStatus } from '@/shared/types';

export interface TaskItem {
  type: TaskType;
  status: TaskStatus;
}
```

```typescript
// src/api/task.ts
import { TaskType } from '@/modules/task/types'; // ✅ 正确

if (task.type === TaskType.TEXT) {
} // ✅ 正常工作
```

---

#### ✅ 正确示例 2：先导入再导出（需要在当前文件使用时）

```typescript
// src/modules/task/types.ts
// 【适用场景】当前文件也需要使用这些枚举时
import { TaskType, TaskStatus } from '@/shared/types';

export { TaskType, TaskStatus };

export interface TaskItem {
  type: TaskType; // ✅ 可以直接使用
  status: TaskStatus;
}
```

---

## 5. ESLint 配置建议

```javascript
// .eslintrc.cjs 或 eslint.config.js
{
  rules: {
    // ✅ 强制类型导入使用 import type
    '@typescript-eslint/consistent-type-imports': [
      'error',
      {
        prefer: 'type-imports',
        disallowTypeAnnotations: true,
        fixStyle: 'separate-type-imports',
      },
    ],

    // ✅ 强制类型导出使用 export type
    '@typescript-eslint/consistent-type-exports': [
      'error',
      {
        fixMixedExportsWithInlineTypeSpecifier: true,
      },
    ],
  },
}
```

---

## 6. 快速检查清单

在创建或修改类型文件时，检查以下事项：

- [ ] **导入枚举**：使用 `import { Enum }` 而非 `import type { Enum }`
- [ ] **导入类**：使用 `import { Class }` 而非 `import type { Class }`（如果需要实例化）
- [ ] **导入接口/类型别名**：使用 `import type { Interface, Type }`
- [ ] **重新导出枚举**：使用 `export { Enum }` 而非 `export type { Enum }`
- [ ] **重新导出接口/类型别名**：使用 `export type { Interface, Type }`
- [ ] **如果文件内需要使用重新导出的枚举**：先 `import` 再 `export`

---

## 7. 常见错误模式总结

### 错误模式 1：对枚举使用 import type

```typescript
// ❌ 错误
import type { TaskType } from './types';
export { TaskType }; // 编译错误或运行时丢失

// ✅ 修复
import { TaskType } from './types';
export { TaskType };
```

---

### 错误模式 2：对枚举使用 export type

```typescript
// ❌ 错误
export type { TaskType } from './types';

// 其他文件导入
import { TaskType } from './re-export';
TaskType.TEXT; // ❌ 运行时错误：TaskType is not defined

// ✅ 修复
export { TaskType } from './types';
```

---

### 错误模式 3：混淆类型和值的重新导出

```typescript
// ❌ 错误
import type { TaskType, User } from './types';
export { TaskType }; // ❌ TaskType 不存在
export type { User }; // ✅ User 可以（但前面不需要 import type）

// ✅ 修复
import type { User } from './types';
import { TaskType } from './types';
export type { User };
export { TaskType };

// ✅ 更简洁的方式（推荐）
export type { User } from './types';
export { TaskType } from './types';
```

---

## 8. 调试技巧

### 当遇到 "does not provide an export named 'XXX'" 错误时：

1. **检查导出文件**：

   ```bash
   # 查看实际导出了什么
   cat src/xxx/types.ts
   ```

2. **检查是否使用了 import type**：

   ```typescript
   // 搜索问题文件
   grep -n "import type.*XXX" src/**/*.ts
   ```

3. **检查是否是枚举**：

   ```typescript
   // 如果是枚举，必须使用普通 import
   export enum TaskType { ... }
   ```

4. **检查 TypeScript 编译输出**：
   ```bash
   # 查看编译后的 .d.ts 文件
   cat dist/types.d.ts
   ```

---

## 9. 团队规范建议

### 代码审查重点

- ✅ 所有枚举导入必须使用 `import { Enum }`
- ✅ 所有枚举导出必须使用 `export { Enum }`
- ✅ 纯类型（interface/type）优先使用 `import type` 和 `export type`
- ✅ 混合导入时分离类型和值的导入语句

### 文件命名建议

```
src/types/
├── enums.ts          # 仅包含枚举定义
├── interfaces.ts     # 仅包含接口定义
├── types.ts          # 仅包含类型别名
└── index.ts          # 统一导出
```

```typescript
// src/types/index.ts
export { TaskType, TaskStatus } from './enums'; // 枚举
export type { User, ApiResponse } from './interfaces'; // 接口
export type { ID, Timestamp } from './types'; // 类型别名
```

---

## 10. 参考资源

- [TypeScript Handbook - Modules](https://www.typescriptlang.org/docs/handbook/modules.html)
- [TypeScript Handbook - Type-Only Imports](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html#type-only-imports-and-export)
- [TypeScript Handbook - Enums](https://www.typescriptlang.org/docs/handbook/enums.html)
- [@typescript-eslint/consistent-type-imports](https://typescript-eslint.io/rules/consistent-type-imports/)

---

**最后更新**: 2025年11月4日
**维护者**: 开发团队
**重要性**: 🔴 极高（反复出现的常见错误）

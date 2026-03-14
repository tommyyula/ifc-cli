---
inclusion: always
---

# 招聘系统前端开发守则

## 项目概述

- **项目性质**：基于 React + TypeScript + Vite 的招聘管理系统前端
- **核心技术栈**：React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **主要功能模块**：候选人管理、职位发布、简历解析、数据看板、用户认证

## 强制性技术栈迁移规范

### shadcn/ui 组件库强制使用


- **无等价组件时**：使用 radix/ui 作为补充，最后考虑自定义实现
- **Props 保持兼容**：替换组件时必须保持原有 Props 接口向后兼容
- **交互逻辑保留**：必须保留原有的交互逻辑和数据渲染逻辑

### 样式系统统一规范

- **禁止 Less 文件**：发现 `.less` 文件时必须立即转换为 Tailwind CSS 类
- **样式迁移流程**：
  1. 分析 `.less` 文件中的样式规则
  2. 转换为等价的 Tailwind CSS 类
  3. 删除原 `.less` 文件
  4. 移除组件中的 `.less` 文件引用
- **Tailwind 优先**：所有新增样式必须使用 Tailwind CSS 类
- **CSS 变量使用**：使用 shadcn/ui 预定义的 CSS 变量进行主题配色,样式只应用shadcn类和由shadcn变量生成的class装饰类,不需要给组件添加额外的自定义装饰css class渲染样式

## 文件组织规范

### 目录结构要求

- **组件放置规则**：
  - 基础 UI 组件 → `/src/components/ui/`
  - 业务组件 → `/src/components/[ModuleName]/`
  - 页面组件 → `/src/pages/[ModuleName]/`
- **API 接口组织**：
  - 按功能模块组织在 `/src/api/[module]/`
  - 必须使用 TypeScript 文件（`.ts`）
  - 类型定义放置在相同目录下的 `types.ts`
- **工具函数规范**：
  - 通用工具 → `/src/utils/`
  - 业务相关工具 → `/src/lib/`

### 文件命名约定

- **组件文件**：使用 PascalCase，例如 `CandidateList.tsx`
- **页面文件**：使用 PascalCase，例如 `DashboardPage.tsx`
- **工具文件**：使用 camelCase，例如 `requestMethod.ts`
- **类型文件**：使用 camelCase，例如 `candidate.types.ts`

## API 集成规范

### 接口开发要求

- **TypeScript 强制**：所有新增 API 接口必须使用 TypeScript
- **类型定义同步**：新增或修改 API 时必须同步更新类型定义
- **接口命名规范**：
  - GET 操作：`get[ResourceName]`, `list[ResourceName]`
  - POST 操作：`create[ResourceName]`, `add[ResourceName]`
  - PUT/PATCH 操作：`update[ResourceName]`
  - DELETE 操作：`delete[ResourceName]`, `remove[ResourceName]`

### 类型定义规范

- **接口类型位置**：与 API 文件同目录下的 `types.ts` 文件
- **命名约定**：
  - 请求类型：`[Operation][Resource]Request`
  - 响应类型：`[Operation][Resource]Response`
  - 数据模型：`[Resource]Model`
- **导出规范**：所有类型必须明确导出，便于其他模块引用

## 组件开发规范

### 组件创建规则

- **shadcn/ui 基础**：新组件必须基于 shadcn/ui 组件构建
- **TypeScript 必须**：所有新组件必须使用 TypeScript
- **Props 接口定义**：必须明确定义 Props 接口
- **forwardRef 使用**：基础组件必须使用 `React.forwardRef`
- **displayName 设置**：组件必须设置 `displayName` 属性

### 组件修改规则

- **引用检查**：修改组件前必须检查所有引用处
- **向后兼容**：修改 Props 接口时必须保持向后兼容
- **测试验证**：修改后必须验证所有使用该组件的页面功能正常

### 组件删除规则

- **引用确认**：删除前必须确认无任何文件引用该组件
- **备份建议**：删除重要组件前建议备份代码

## 代码质量规范

### TypeScript 要求

- **禁止新建 JavaScript 文件**：所有新文件必须使用 TypeScript（`.ts` 或 `.tsx`）
- **现有 JavaScript 文件迁移**：修改现有 `.js` 文件时必须同时迁移到 TypeScript
- **类型注解**：函数参数、返回值、组件 Props 必须明确类型定义
- **严格模式**：遵循 `tsconfig.json` 中的严格类型检查设置

### ESLint 和格式化

- **ESLint 规则遵循**：必须通过 ESLint 检查
- **Prettier 格式化**：代码提交前必须经过 Prettier 格式化
- **导入排序**：使用正确的导入顺序（第三方库 → 相对路径导入）

## 关键文件交互规范

### 路由配置联动

- **路由修改时**：必须同步更新 `/src/router/index.jsx`
- **新增页面时**：必须在路由配置中添加对应路由
- **页面删除时**：必须从路由配置中移除对应路由

### API 和类型定义联动

- **API 接口修改**：必须同步更新相关 TypeScript 类型定义
- **类型定义更新**：必须检查所有使用该类型的组件和页面
- **请求响应结构变更**：必须同步更新前端调用代码

### 组件和页面联动

- **组件接口修改**：必须检查 `/src/pages/` 中的所有使用处
- **组件删除**：必须确认 `/src/components/` 和 `/src/pages/` 中无引用
- **新增组件**：建议在 `/src/components/ui/` 先添加基础版本

## AI 决策规范

### 优先级判断标准

1. **用户体验稳定性** > 技术栈一致性 > 代码美观性
2. **现有功能保持** > 新功能添加
3. **TypeScript 类型安全** > JavaScript 灵活性
4. **shadcn/ui 组件** > 自定义组件 > 第三方组件库

### 模糊情况决策树

- **样式冲突处理**：
  1. 优先保留 Tailwind CSS 样式
  2. 移除冲突的 Less 样式规则
  3. 确保视觉效果与原设计一致
  4. 测试响应式布局正常

- **文件重复处理**：
  1. 比较功能完整性，保留更完整的版本
  2. 将必要功能合并到保留文件中
  3. 更新所有引用到合并后的文件
  4. 删除重复文件

## 严格禁止事项

### 绝对不能做的操作

- **❌ 创建新的 `.less` 文件**：必须使用 Tailwind CSS
- **❌ 破坏现有 API 接口契约**：修改接口时必须保持向后兼容
- **❌ 删除未确认引用的代码**：删除前必须确认无其他文件引用
- **❌ 使用内联样式**：除非绝对必要，禁止使用 style 属性
- **❌ 忽略 TypeScript 错误**：禁止使用 `@ts-ignore` 忽略类型错误
- **❌ 直接操作 DOM**：必须通过 React 方式操作组件状态

### 需要谨慎处理的操作

- **⚠️ 修改公共组件**：必须评估影响范围
- **⚠️ 更改 API 接口**：必须确保所有调用方兼容
- **⚠️ 删除工具函数**：必须确认无其他模块依赖
- **⚠️ 修改路由结构**：必须考虑用户书签和外链影响

## 执行检查清单

### 组件修改后检查

- [ ] 所有引用该组件的页面功能正常
- [ ] Props 接口保持向后兼容
- [ ] TypeScript 类型检查通过
- [ ] ESLint 检查无错误
- [ ] 样式在不同屏幕尺寸下正常显示

### API 修改后检查

- [ ] 相关 TypeScript 类型定义已更新
- [ ] 所有调用该 API 的组件已适配
- [ ] 错误处理逻辑完整
- [ ] 接口文档已更新（如有）

### 文件删除前检查

- [ ] 全项目搜索确认无引用
- [ ] 检查动态导入是否存在
- [ ] 检查配置文件中的引用
- [ ] 备份重要代码（如需要）

## 应该做什么示例

### ✅ 正确的组件替换

```tsx

// 替换后 (shadcn/ui)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog } from '@/components/ui/dialog';
```

### ✅ 正确的样式迁移

```tsx
// 替换前 (.less)
import './index.less';
<div className="candidate-card">

// 替换后 (Tailwind)
<div className="bg-white rounded-lg shadow-md p-4 border">
```

### ✅ 正确的 TypeScript 使用

```tsx
// 正确的组件定义
interface CandidateCardProps {
  candidate: CandidateModel;
  onSelect?: (id: string) => void;
  className?: string;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, onSelect, className }) => {
  // 组件实现
};
```

## 不应该做什么示例

### ❌ 错误的组件使用


### ❌ 错误的样式处理

```tsx
// 错误：创建新的 .less 文件
import './newComponent.less';

// 错误：使用内联样式代替 Tailwind
<div style={{ padding: '16px', background: '#fff' }}>
```

### ❌ 错误的类型处理

```tsx
// 错误：忽略 TypeScript 错误
// @ts-ignore
const result = apiCall();

// 错误：使用 any 类型
interface Props {
  data: any;
}
```

---

**最后更新**：生成于项目规范初始化
**适用范围**：recruit-front 项目的所有开发活动
**执行要求**：AI Agent 必须严格遵循以上所有规范

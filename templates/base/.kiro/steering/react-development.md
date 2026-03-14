---
inclusion: fileMatch
fileMatchPattern: ['*.jsx', '*.tsx', '*.js', '*.ts']
---

# React 开发规范

## 组件开发

- **禁止新建 JavaScript 文件**：所有新文件必须使用 TypeScript（`.ts` 或 `.tsx`）
- 使用函数组件和 Hooks
- 组件文件名使用 PascalCase（如 `UserProfile.tsx`）
- 组件名与文件名保持一致
- 使用 TypeScript 进行类型检查
- 代码结构分层，组件的封装抽离，组件的复用性，开发新的页面代码的时候优先使用的之前的使用过的组件进行开发新的页面
- 新开发的组件必须使用shadcn的ui组件作为基础ui组件库进行开发,使用 shadcn/ui 预定义的 CSS 变量进行主题配色,样式只应用shadcn类和由shadcn变量生成的class装饰类,不需要给组件添加额外的自定义装饰css class渲染样式

- 创建新组件和修改原有代码的过程中，把单一的功能封装成单一组件，抽离到单一的文件，引入使用
- 代码可维护性：大文件拆分为多个小组件
- 代码复用性：通用组件可在多个页面复用
- 开发体验：组件职责单一，便于理解和修改
- 样式一致性：使用 Tailwind CSS 和 shadcn/ui
- 样式规范：use Shadcn components only and Shadcn variable color names only,使用 shadcn/ui 预定义的 CSS 变量进行主题配色,样式只应用shadcn类和由shadcn变量生成的class装饰类,不需要给组件添加额外的自定义装饰css class渲染颜色

## Typography 组件使用规范

### 强制使用 Typography 组件

- **禁止使用裸 HTML 文本元素**：所有文本展示必须使用 `@/components/ui/typography` 组件
- **替换原则**：发现 `<h1>`, `<h2>`, `<p>`, `<span translate="no">` 等裸文本元素时，必须立即替换为 Typography 组件
- **一致性保证**：确保整个项目的文字排版风格统一

### Typography 组件变体

#### 标题类型

- **h1**: `<Typography variant="h1">` - 主标题，4xl字体，超粗体
- **h2**: `<Typography variant="h2">` - 副标题，3xl字体，半粗体，带下边框
- **h3**: `<Typography variant="h3">` - 三级标题，2xl字体，半粗体
- **h4**: `<Typography variant="h4">` - 四级标题，xl字体，半粗体
- **h5**: `<Typography variant="h5">` - 五级标题，lg字体，半粗体
- **h6**: `<Typography variant="h6">` - 六级标题，base字体，半粗体

#### 正文类型

- **p**: `<Typography variant="p">` - 正文段落（默认变体）
- **lead**: `<Typography variant="lead">` - 引言文字，xl字体，静音色彩
- **large**: `<Typography variant="large">` - 大号文字，lg字体，半粗体
- **small**: `<Typography variant="small">` - 小号文字，sm字体，中等粗细
- **muted**: `<Typography variant="muted">` - 静音文字，sm字体，静音色彩

#### 特殊类型

- **blockquote**: `<Typography variant="blockquote">` - 引用块，带左边框，斜体
- **code**: `<Typography variant="code">` - 行内代码，等宽字体，背景色

### 使用示例

```tsx
// ✅ 正确使用 Typography 组件
import { Typography } from '@/components/ui/typography';

// 页面标题
<Typography variant="h1">用户管理</Typography>

// 区块标题
<Typography variant="h3">个人信息</Typography>

// 正文内容
<Typography variant="p">这是一段正文内容...</Typography>

// 静音提示文字
<Typography variant="muted">最后更新：2024年1月1日</Typography>

// 动态元素切换
<Typography variant="h2" as="h3">语义上是h3，但样式是h2</Typography>
```

### 禁止的用法

```tsx
// ❌ 错误：使用裸HTML元素
<h1>页面标题</h1>
<p>段落内容</p>
<span translate="no" className="text-sm text-muted-foreground">提示文字</span>

// ❌ 错误：手动添加Tailwind文字类
<div className="text-2xl font-bold">标题</div>
<div className="text-sm text-gray-500">描述</div>
```

### 实际应用场景

#### 页面标题和导航

```tsx
// 页面主标题
<Typography variant="h1">候选人管理</Typography>
// 区块标题
<Typography variant="h2">筛选条件</Typography>
// 子区块标题
<Typography variant="h3">基本信息</Typography>
```

#### 卡片和列表

```tsx
// 卡片标题
<Typography variant="h4">{candidate.name}</Typography>
// 卡片描述
<Typography variant="p">{candidate.description}</Typography>
// 状态信息
<Typography variant="small">{candidate.status}</Typography>
```

#### 表单和输入

```tsx
// 表单标签
<Typography variant="h5" as="label">姓名</Typography>
// 帮助文字
<Typography variant="muted">请输入真实姓名</Typography>
// 错误信息
<Typography variant="small" className="text-destructive">{error}</Typography>
```

#### 数据展示

```tsx
// 数据标题
<Typography variant="large">简历总数</Typography>
// 数据值可以用不同的变体
<Typography variant="h2" as="div">1,234</Typography>
// 数据说明
<Typography variant="muted">较上月增长 12%</Typography>
```

### Typography 迁移策略

#### 逐步替换现有代码

1. **优先级顺序**：页面标题 > 区块标题 > 正文内容 > 辅助文字
2. **批量替换**：使用查找替换功能快速转换常见模式
3. **测试验证**：替换后确保视觉效果和语义正确性

#### 替换对照表

- `<h1>` → `<Typography variant="h1">`
- `<h2>` → `<Typography variant="h2">`
- `<h3>` → `<Typography variant="h3">`
- `<p>` → `<Typography variant="p">`
- `<span translate="no" className="text-sm text-muted-foreground">` → `<Typography variant="muted">`
- `<div className="text-lg font-semibold">` → `<Typography variant="large">`

## 导入规范

按以下顺序组织导入：

1. React 相关导入
2. 第三方库导入
3. 项目内部模块导入
4. 相对路径导入

- 导入之间用空行分隔
- 按字母顺序排序

## 状态管理

- 使用 React Hooks（useState, useEffect, useContext）
- 合理使用 useMemo 和 useCallback 优化性能
- 避免在渲染函数中创建新对象

## 性能优化

- 使用 React.memo 优化组件渲染
- 合理使用 useMemo 和 useCallback
- 避免在渲染函数中创建新对象
- 使用 React.lazy 进行代码分割

## 错误处理

- 使用 try-catch 处理异步错误
- 提供有意义的错误信息
- 使用 TypeScript 严格模式

## 组件结构

```tsx
// 推荐的组件结构
import React from 'react';
import { useState, useEffect } from 'react';

interface ComponentProps {
  // 类型定义
}

export const ComponentName: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // 状态定义
  const [state, setState] = useState();

  // 副作用
  useEffect(() => {
    // 副作用逻辑
  }, []);

  // 事件处理
  const handleClick = () => {
    // 处理逻辑
  };

  // 渲染
  return <div>{/* JSX 内容 */}</div>;
};
```

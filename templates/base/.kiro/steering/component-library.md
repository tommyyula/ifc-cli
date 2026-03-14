---
inclusion: always
---

# UI 组件库规范

## shadcn/ui 组件库生态

### 官方组件库

项目使用 [shadcn/ui](https://ui.shadcn.com/docs/components) 作为基础组件库，提供完整的组件生态系统。
在shadcn/ui基础之上，如果缺乏的业务组件，项目使用 [radix/ui](https://www.radix-ui.com/themes/docs) 作为补充

### 公司UI主题规范

项目使用[shadcn-colors](https://design.item.com/guidelines/shadcn-colors) 主题配色方案。使用 shadcn/ui 预定义的 CSS 变量进行主题配色,样式只应用shadcn类和由shadcn变量生成的class装饰类,不需要给组件添加额外的自定义装饰css class渲染样式

### 可用组件列表

根据 shadcn/ui 官方文档，以下组件可供使用：

#### 布局组件

- **Accordion** - 手风琴折叠组件
- **Aspect Ratio** - 宽高比组件
- **Card** - 卡片容器组件
- **Collapsible** - 可折叠组件
- **Resizable** - 可调整大小组件
- **Scroll-area** - 滚动区域组件
- **Separator** - 分隔线组件
- **Sheet** - 侧边抽屉组件
- **Sidebar** - 侧边栏组件

#### 表单组件

- **Button** - 按钮组件
- **Checkbox** - 复选框组件
- **Input** - 输入框组件
- **Input OTP** - 一次性密码输入组件
- **Label** - 标签组件
- **Radio Group** - 单选按钮组
- **Select** - 选择器组件
- **Switch** - 开关组件
- **Textarea** - 多行文本输入组件
- **Toggle** - 切换按钮组件
- **Toggle Group** - 切换按钮组

#### 数据展示组件

- **Avatar** - 头像组件
- **Badge** - 徽章组件
- **Calendar** - 日历组件
- **Chart** - 图表组件
- **Data Table** - 数据表格组件
- **Progress** - 进度条组件
- **Skeleton** - 骨架屏组件
- **Table** - 表格组件
- **Typography** - 文字排版组件

#### 导航组件

- **Breadcrumb** - 面包屑导航
- **Command** - 命令面板组件
- **Context Menu** - 右键菜单组件
- **Dropdown Menu** - 下拉菜单组件
- **Menubar** - 菜单栏组件
- **Navigation Menu** - 导航菜单组件
- **Pagination** - 分页组件
- **Tabs** - 标签页组件

#### 反馈组件

- **Alert** - 警告提示组件
- **Alert Dialog** - 警告对话框组件
- **Dialog** - 对话框组件
- **Drawer** - 抽屉组件
- **Hover Card** - 悬停卡片组件
- **Popover** - 弹出框组件
- **Sonner** - 轻量级 Toast 组件
- **Toast** - 消息提示组件
- **Tooltip** - 工具提示组件

#### 交互组件

- **Carousel** - 轮播图组件
- **Combobox** - 组合框组件
- **Date Picker** - 日期选择器组件
- **Slider** - 滑块组件

## 组件开发原则

### 优先使用 shadcn.ui [https://ui.shadcn.com/docs/components]

- **避免重复造轮子**：- 新开发的组件必须使用shadcn的ui组件作为基础ui组件库进行开发
- **保持一致性**：使用统一的组件库确保 UI 一致性
- **减少维护成本**：利用成熟的组件库减少自定义组件开发

### 组件设计原则

- **禁止新建 JavaScript 文件**：所有新文件必须使用 TypeScript（`.ts` 或 `.tsx`）
- **可复用性**：组件应该是可复用的、可配置的
- **可组合性**：支持组件组合和嵌套
- **可访问性**：遵循 WCAG 2.1 可访问性标准
- **响应式设计**：支持移动端和桌面端
- use Shadcn components only and Shadcn variable color names only

## 组件结构规范

### 基础组件结构

```tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
  // 其他 props
}

export const ComponentName = React.forwardRef<HTMLDivElement, ComponentProps>(({ className, children, ...props }, ref) => {
  return (
    <div ref={ref} className={cn('base-classes', className)} {...props}>
      {children}
    </div>
  );
});

ComponentName.displayName = 'ComponentName';
```

### 表单组件结构

```tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface FormComponentProps {
  className?: string;
  error?: string;
  // 其他表单相关 props
}

export const FormComponent = React.forwardRef<HTMLInputElement, FormComponentProps>(({ className, error, ...props }, ref) => {
  return (
    <div className='space-y-2'>
      <input
        ref={ref}
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-destructive',
          className
        )}
        {...props}
      />
      {error && <p className='text-sm text-destructive'>{error}</p>}
    </div>
  );
});

FormComponent.displayName = 'FormComponent';
```

## 样式集成规范

### Tailwind CSS 集成

- 使用 `cn` 工具函数组合类名
- 使用 Tailwind CSS 进行样式开发
- 支持通过 `className` prop 自定义样式
- 使用 CSS 变量定义主题色彩

### 主题系统

```css
/* 使用 CSS 变量定义主题 */
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;
  --muted: 210 40% 96%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96%;
  --accent-foreground: 222.2 84% 4.9%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 222.2 84% 4.9%;
  --radius: 0.5rem;
}
```

## 组件分类和组织

### 基础组件（ui/）

- 按钮、输入框、选择器等基础交互组件
- 表格、卡片等布局组件
- 表单相关组件

### 业务组件

- 按功能模块组织的业务组件
- 如 Login、Register、DashboardPage 等
- 每个模块有自己的目录和样式文件

### 复合组件

- 基于基础组件构建的复合组件
- 包含业务逻辑的智能组件
- 页面级别的容器组件

## 组件文档规范

### JSDoc 注释

```tsx
/**
 * 按钮组件
 * @param {ButtonProps} props - 按钮属性
 * @param {string} props.variant - 按钮变体：default | destructive | outline | secondary | ghost | link
 * @param {string} props.size - 按钮尺寸：default | sm | lg | icon
 * @param {boolean} props.disabled - 是否禁用
 * @param {React.ReactNode} props.children - 按钮内容
 * @returns {JSX.Element} 按钮组件
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => {
  // 组件实现
});
```

### 使用示例

```tsx
// 基础用法
<Button>点击我</Button>

// 带变体的用法
<Button variant="destructive" size="lg">
  删除
</Button>

// 带图标的用法
<Button size="icon">
  <Plus className="h-4 w-4" />
</Button>
```

## 可访问性规范

### ARIA 标签

- 使用语义化 HTML 标签
- 提供 `aria-label`、`aria-describedby` 等属性
- 确保键盘导航支持
- 支持屏幕阅读器

### 键盘导航

```tsx
// 支持键盘导航的组件示例
<div
  role='button'
  tabIndex={0}
  onKeyDown={e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  }}
  onClick={onClick}>
  {children}
</div>
```

## 响应式设计规范

### 移动优先

- 使用 Tailwind CSS 响应式类
- 移动优先的设计方法
- 测试不同屏幕尺寸

### 断点系统

```css
/* Tailwind CSS 默认断点 */
sm: 640px   /* 小屏幕 */
md: 768px   /* 中等屏幕 */
lg: 1024px  /* 大屏幕 */
xl: 1280px  /* 超大屏幕 */
2xl: 1536px /* 2倍超大屏幕 */
```

## 性能优化

### 组件优化

- 使用 `React.memo` 优化组件渲染
- 合理使用 `useMemo` 和 `useCallback`
- 避免在渲染函数中创建新对象
- 使用 `React.lazy` 进行代码分割

### 按需加载

```tsx
// 动态导入组件
const LazyComponent = React.lazy(() => import('./LazyComponent'));

// 使用 Suspense 包装
<Suspense fallback={<Skeleton />}>
  <LazyComponent />
</Suspense>;
```

## 最佳实践

### 组件命名

- 使用 PascalCase 命名组件
- 组件名与文件名保持一致
- 使用描述性的名称

### 文件组织

```
src/components/
├── ui/                    # 基础 UI 组件
│   ├── button.tsx
│   ├── input.tsx
│   └── card.tsx
├── forms/                 # 表单相关组件
│   ├── login-form.tsx
│   └── register-form.tsx
└── layout/               # 布局组件
    ├── header.tsx
    └── sidebar.tsx
```

### 类型安全

- 使用 TypeScript 定义组件 props 类型
- 使用泛型提高组件复用性
- 避免使用 `any` 类型

### 错误处理

- 提供有意义的错误信息
- 使用错误边界捕获组件错误
- 优雅降级处理异常情况

- 移动优先的设计方法
- 测试不同屏幕尺寸
- 确保组件在不同设备上的可用性

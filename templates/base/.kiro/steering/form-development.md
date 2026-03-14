---
inclusion: always
---

# Form 表单开发规范

## 核心原则

**强制使用 shadcn/ui Form 组件 + React Hook Form + Zod**

```
Zod Schema（验证层）→ React Hook Form（逻辑层）→ shadcn/ui（UI层）
```

## 技术栈决策

### 项目现状

```json
{
  "当前使用": "React Hook Form + Zod",
  "已安装依赖": {
    "react-hook-form": "^7.65.0",
    "@hookform/resolvers": "^5.2.2",
    "zod": "^4.1.12"
  },
  "未来可选": "TanStack Form（跨框架场景）"
}
```

### 表单库选择决策树

```
表单开发需求
   ↓
字段数量？
   ├─ ≤ 3 个 → React Hook Form（轻量快速）
   ├─ 4-10 个 → React Hook Form（推荐）
   └─ > 10 个 → React Hook Form（性能优秀）
      ↓
需要跨框架复用？
   ├─ 是 → 考虑 TanStack Form
   └─ 否 → React Hook Form（项目标准）
      ↓
需要极致 TypeScript 体验？
   ├─ 是 → 可考虑 TanStack Form
   └─ 否 → React Hook Form（完全满足）
```

### 强制规范

- ✅ **所有表单必须使用 shadcn/ui Form 组件**
- ✅ **必须使用 React Hook Form + Zod 验证**
- ✅ **必须定义 Zod Schema**
- ✅ **验证 Schema 独立管理在 `/lib/validation/` 目录**
- ✅ **禁止直接使用原生表单元素**

## 开发流程

### 标准表单开发 4 步骤

```tsx
// Step 1: 定义 Zod Schema（独立文件）
// src/lib/validation/user.validation.ts
import { z } from 'zod';

export const userFormSchema = z.object({
  username: z.string().min(2, '用户名至少 2 个字符').max(50, '用户名最多 50 个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  age: z.number().min(18, '年龄必须大于 18 岁').optional(),
});

export type UserFormValues = z.infer<typeof userFormSchema>;

// Step 2: 创建表单组件
// src/components/forms/UserForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { userFormSchema, type UserFormValues } from '@/lib/validation/user.validation';

export const UserForm: React.FC = () => {
  // Step 3: 初始化表单
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      username: '',
      email: '',
    },
  });

  // Step 4: 提交处理
  const onSubmit = (values: UserFormValues) => {
    console.log(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <FormField
          control={form.control}
          name='username'
          render={({ field }) => (
            <FormItem>
              <FormLabel>用户名</FormLabel>
              <FormControl>
                <Input placeholder='请输入用户名' {...field} />
              </FormControl>
              <FormDescription>这是您的公开显示名称</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>邮箱</FormLabel>
              <FormControl>
                <Input type='email' placeholder='请输入邮箱' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type='submit'>提交</Button>
      </form>
    </Form>
  );
};
```

## Zod Schema 验证规范

### 常用验证规则

```tsx
import { z } from 'zod';

// 字符串验证
z.string().min(2, '最少 2 个字符').max(50, '最多 50 个字符').trim();

// 邮箱验证
z.string().email('请输入有效的邮箱地址');

// 数字验证
z.number().min(0, '必须大于等于 0').max(100, '必须小于等于 100').int('必须是整数');

// 可选字段
z.string().optional();

// 带默认值
z.string().default('默认值');

// 枚举验证
z.enum(['admin', 'user', 'guest'], {
  errorMap: () => ({ message: '角色必须是 admin、user 或 guest' }),
});

// 日期验证
z.date().min(new Date('2024-01-01'), '日期必须在 2024 年之后');

// 正则验证
z.string().regex(/^[a-zA-Z0-9_]+$/, '只能包含字母、数字和下划线');

// URL 验证
z.string().url('请输入有效的 URL');

// 自定义验证
z.string()
  .refine(val => val.length > 0, '不能为空')
  .refine(val => !val.includes(' '), '不能包含空格');

// 数组验证
z.array(z.string()).min(1, '至少选择一项').max(5, '最多选择 5 项');

// 对象验证
z.object({
  name: z.string(),
  age: z.number(),
});

// 联合类型
z.union([z.string(), z.number()]);

// 交叉验证（跨字段验证）
z.object({
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
}).refine(data => data.password === data.confirmPassword, {
  message: '两次密码输入不一致',
  path: ['confirmPassword'],
});
```

### Schema 文件组织

```
src/lib/validation/
├── auth.validation.ts        # 认证相关
├── user.validation.ts        # 用户相关
├── job.validation.ts         # 职位相关
├── candidate.validation.ts   # 候选人相关
└── common.validation.ts      # 通用验证规则
```

## shadcn/ui Form 组件使用

### 必须使用的组件

```tsx
import {
  Form, // 表单容器（必需）
  FormControl, // 表单控件包装器（必需）
  FormDescription, // 字段说明（可选）
  FormField, // 字段渲染器（必需）
  FormItem, // 字段容器（必需）
  FormLabel, // 字段标签（必需）
  FormMessage, // 错误信息（必需）
} from '@/components/ui/form';
```

### 标准字段模板

```tsx
<FormField
  control={form.control}
  name='fieldName'
  render={({ field }) => (
    <FormItem>
      <FormLabel>字段标签</FormLabel>
      <FormControl>
        <Input placeholder='占位符' {...field} />
      </FormControl>
      <FormDescription>可选的字段说明</FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

## 常用表单字段实现

### 输入框 (Input)

```tsx
<FormField
  control={form.control}
  name='username'
  render={({ field }) => (
    <FormItem>
      <FormLabel>用户名</FormLabel>
      <FormControl>
        <Input placeholder='请输入用户名' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 文本域 (Textarea)

```tsx
<FormField
  control={form.control}
  name='description'
  render={({ field }) => (
    <FormItem>
      <FormLabel>描述</FormLabel>
      <FormControl>
        <Textarea placeholder='请输入描述' className='resize-none' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 选择器 (Select)

```tsx
<FormField
  control={form.control}
  name='role'
  render={({ field }) => (
    <FormItem>
      <FormLabel>角色</FormLabel>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder='请选择角色' />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value='admin'>管理员</SelectItem>
          <SelectItem value='user'>用户</SelectItem>
          <SelectItem value='guest'>访客</SelectItem>
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 复选框 (Checkbox)

```tsx
<FormField
  control={form.control}
  name='terms'
  render={({ field }) => (
    <FormItem className='flex flex-row items-start space-x-3 space-y-0'>
      <FormControl>
        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
      </FormControl>
      <div className='space-y-1 leading-none'>
        <FormLabel>同意服务条款</FormLabel>
        <FormDescription>您需要同意我们的服务条款才能继续</FormDescription>
      </div>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 单选框 (Radio Group)

```tsx
<FormField
  control={form.control}
  name='type'
  render={({ field }) => (
    <FormItem className='space-y-3'>
      <FormLabel>通知方式</FormLabel>
      <FormControl>
        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className='flex flex-col space-y-1'>
          <FormItem className='flex items-center space-x-3 space-y-0'>
            <FormControl>
              <RadioGroupItem value='email' />
            </FormControl>
            <FormLabel className='font-normal'>邮箱</FormLabel>
          </FormItem>
          <FormItem className='flex items-center space-x-3 space-y-0'>
            <FormControl>
              <RadioGroupItem value='sms' />
            </FormControl>
            <FormLabel className='font-normal'>短信</FormLabel>
          </FormItem>
        </RadioGroup>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 开关 (Switch)

```tsx
<FormField
  control={form.control}
  name='notifications'
  render={({ field }) => (
    <FormItem className='flex flex-row items-center justify-between rounded-lg border p-4'>
      <div className='space-y-0.5'>
        <FormLabel className='text-base'>接收通知</FormLabel>
        <FormDescription>接收有关您账户的邮件通知</FormDescription>
      </div>
      <FormControl>
        <Switch checked={field.value} onCheckedChange={field.onChange} />
      </FormControl>
    </FormItem>
  )}
/>
```

### 日期选择器 (Date Picker)

```tsx
<FormField
  control={form.control}
  name='dob'
  render={({ field }) => (
    <FormItem className='flex flex-col'>
      <FormLabel>出生日期</FormLabel>
      <Popover>
        <PopoverTrigger asChild>
          <FormControl>
            <Button variant='outline' className={cn('w-[240px] pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
              {field.value ? format(field.value, 'PPP') : <span translate='no'>选择日期</span>}
              <CalendarIcon className='ml-auto size-4 opacity-50' />
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <Calendar
            mode='single'
            selected={field.value}
            onSelect={field.onChange}
            disabled={date => date > new Date() || date < new Date('1900-01-01')}
            initialFocus
          />
        </PopoverContent>
      </Popover>
      <FormMessage />
    </FormItem>
  )}
/>
```

## 高级功能实现

### 动态字段数组 (useFieldArray)

```tsx
import { useFieldArray } from 'react-hook-form';

const formSchema = z.object({
  urls: z.array(
    z.object({
      value: z.string().url('请输入有效的 URL'),
    })
  ),
});

const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    urls: [{ value: '' }],
  },
});

const { fields, append, remove } = useFieldArray({
  control: form.control,
  name: 'urls',
});

return (
  <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {fields.map((field, index) => (
        <FormField
          key={field.id}
          control={form.control}
          name={`urls.${index}.value`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL {index + 1}</FormLabel>
              <FormControl>
                <div className='flex gap-2'>
                  <Input {...field} />
                  <Button type='button' variant='outline' onClick={() => remove(index)}>
                    删除
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
      <Button type='button' variant='outline' onClick={() => append({ value: '' })}>
        添加 URL
      </Button>
      <Button type='submit'>提交</Button>
    </form>
  </Form>
);
```

### 条件字段显示

```tsx
const showAdvanced = form.watch('showAdvanced');

return (
  <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FormField
        control={form.control}
        name='showAdvanced'
        render={({ field }) => (
          <FormItem className='flex items-center space-x-2'>
            <FormControl>
              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <FormLabel>显示高级选项</FormLabel>
          </FormItem>
        )}
      />

      {showAdvanced && (
        <FormField
          control={form.control}
          name='advancedOption'
          render={({ field }) => (
            <FormItem>
              <FormLabel>高级选项</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </form>
  </Form>
);
```

### 表单重置

```tsx
// 重置为初始值
<Button type='button' variant='outline' onClick={() => form.reset()}>
  重置
</Button>

// 重置为指定值
<Button
  type='button'
  variant='outline'
  onClick={() =>
    form.reset({
      username: '新用户',
      email: 'new@example.com',
    })
  }>
  重置为默认值
</Button>
```

### 手动设置字段值

```tsx
// 设置单个字段
form.setValue('username', '新值');

// 设置多个字段
form.setValue('username', '新值');
form.setValue('email', 'new@example.com');

// 触发验证
form.setValue('username', '新值', {
  shouldValidate: true,
  shouldDirty: true,
  shouldTouch: true,
});
```

### 手动触发验证

```tsx
// 验证所有字段
const isValid = await form.trigger();

// 验证单个字段
const isUsernameValid = await form.trigger('username');

// 验证多个字段
const areValid = await form.trigger(['username', 'email']);
```

## 错误处理

### 服务端错误

```tsx
const onSubmit = async (values: UserFormValues) => {
  try {
    await api.createUser(values);
    toast.success('创建成功');
  } catch (error) {
    if (error instanceof ApiError) {
      // 设置服务端错误
      form.setError('username', {
        type: 'server',
        message: error.message,
      });

      // 设置根级别错误
      form.setError('root', {
        type: 'server',
        message: '提交失败，请稍后重试',
      });
    }
  }
};

// 显示根级别错误
{
  form.formState.errors.root && <Alert variant='destructive'>{form.formState.errors.root.message}</Alert>;
}
```

### 自定义错误提示

```tsx
const formSchema = z.object({
  password: z.string().min(8, {
    message: '密码至少需要 8 个字符',
  }),
  email: z.string().email({
    message: '请输入有效的邮箱地址',
  }),
});
```

## 表单状态管理

### 常用状态

```tsx
const form = useForm<FormValues>({
  resolver: zodResolver(formSchema),
});

// 表单是否提交中
const isSubmitting = form.formState.isSubmitting;

// 表单是否有效
const isValid = form.formState.isValid;

// 表单是否被修改
const isDirty = form.formState.isDirty;

// 字段是否被触摸
const isTouched = form.formState.touchedFields.username;

// 获取所有错误
const errors = form.formState.errors;

// 获取字段值
const username = form.watch('username');

// 监听所有字段
const allValues = form.watch();
```

### 禁用提交按钮

```tsx
<Button type='submit' disabled={form.formState.isSubmitting || !form.formState.isValid}>
  {form.formState.isSubmitting ? '提交中...' : '提交'}
</Button>
```

## 样式规范

### 表单布局

```tsx
// ✅ 推荐：使用 space-y 控制字段间距
<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
  {/* 表单字段 */}
</form>

// ✅ 推荐：使用 Grid 布局
<form onSubmit={form.handleSubmit(onSubmit)} className='grid gap-6'>
  <div className='grid grid-cols-2 gap-4'>
    <FormField name='firstName' />
    <FormField name='lastName' />
  </div>
</form>
```

### 按钮组

```tsx
<div className='flex justify-end gap-4'>
  <Button type='button' variant='outline' onClick={() => form.reset()}>
    取消
  </Button>
  <Button type='submit'>提交</Button>
</div>
```

## 无障碍性规范

### 必须提供的属性

```tsx
<FormField
  control={form.control}
  name='email'
  render={({ field }) => (
    <FormItem>
      <FormLabel>邮箱</FormLabel> {/* ✅ 必需：提供标签 */}
      <FormControl>
        <Input
          type='email'
          placeholder='请输入邮箱'
          aria-describedby='email-description' // ✅ 关联描述
          aria-invalid={!!form.formState.errors.email} // ✅ 标记错误状态
          aria-required='true' // ✅ 标记必填
          {...field}
        />
      </FormControl>
      <FormDescription id='email-description'>我们不会分享您的邮箱</FormDescription>
      <FormMessage /> {/* ✅ 必需：显示错误信息 */}
    </FormItem>
  )}
/>
```

## 性能优化

### 使用 useMemo 缓存 Schema

```tsx
const formSchema = useMemo(
  () =>
    z.object({
      username: z.string().min(2),
      email: z.string().email(),
    }),
  []
);
```

### 避免不必要的重渲染

```tsx
// ✅ 推荐：使用 watch 监听特定字段
const username = form.watch('username');

// ❌ 避免：监听所有字段导致频繁重渲染
const allValues = form.watch();
```

### 延迟验证

```tsx
const form = useForm<FormValues>({
  resolver: zodResolver(formSchema),
  mode: 'onBlur', // 失焦时验证，而非每次输入
  reValidateMode: 'onChange', // 错误后每次输入都验证
});
```

## 文件组织

```
src/
├── components/
│   └── forms/                     # 表单组件
│       ├── auth/
│       │   ├── LoginForm.tsx
│       │   └── RegisterForm.tsx
│       ├── user/
│       │   ├── UserProfileForm.tsx
│       │   └── UserSettingsForm.tsx
│       └── shared/
│           ├── FormFieldWrapper.tsx
│           └── FormActions.tsx
├── lib/
│   └── validation/                # Zod Schema（独立管理）
│       ├── auth.validation.ts
│       ├── user.validation.ts
│       ├── job.validation.ts
│       └── common.validation.ts
└── hooks/
    └── useFormPersist.ts          # 表单持久化 Hook
```

## 命名规范

### Schema 命名

```tsx
// ✅ 推荐：使用 *FormSchema 后缀
export const userFormSchema = z.object({});
export const loginFormSchema = z.object({});

// ✅ 推荐：导出类型
export type UserFormValues = z.infer<typeof userFormSchema>;
```

### 组件命名

```tsx
// ✅ 推荐：使用 *Form 后缀
export const UserForm: React.FC = () => {};
export const LoginForm: React.FC = () => {};
export const JobApplicationForm: React.FC = () => {};

// ❌ 避免：过于简短
export const Form: React.FC = () => {};
```

## 常见问题速查

### Q1: React Hook Form vs TanStack Form？

**A**: 项目默认使用 React Hook Form，除非有特殊需求（跨框架、极致 TypeScript 体验）。

### Q2: 验证时机如何选择？

**A**: 推荐配置：

- `mode: 'onBlur'` - 失焦时验证（用户体验好）
- `reValidateMode: 'onChange'` - 错误后每次输入都验证（快速反馈）

### Q3: 如何处理服务端验证错误？

**A**: 使用 `form.setError()` 手动设置错误信息。

### Q4: 如何实现表单持久化？

**A**: 使用 `form.watch()` 监听变化并保存到 localStorage，或使用 `useFormPersist` 自定义 Hook。

### Q5: 如何处理文件上传？

**A**: 使用 `input type="file"` 配合 `onChange` 手动处理，Zod 验证使用 `z.instanceof(File)`。

## 参考资源

- **完整文档**：`/docs/TANSTACK_FORM_GUIDE.md`
- **React Hook Form 官方文档**：https://react-hook-form.com
- **Zod 官方文档**：https://zod.dev
- **shadcn/ui Form 文档**：https://ui.shadcn.com/docs/components/form

---

**最后更新**：2025年10月29日

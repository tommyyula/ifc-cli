---
inclusion: always
---

# TanStack Table 表格开发规范

## 核心原则

**TanStack Table 是 Headless UI 库**：只提供逻辑层，UI 层完全由 shadcn/ui 组件控制。

```
TanStack Table（逻辑）→ shadcn/ui（UI）→ Tailwind CSS（样式）
```

## 强制技术栈

### 必需依赖

```json
{
  "@tanstack/react-table": "^8.21.3",
  "shadcn/ui": "Table 组件",
  "@dnd-kit/core": "拖拽功能",
  "@dnd-kit/sortable": "拖拽排序",
  "zod": "数据验证"
}
```

### 强制使用 shadcn/ui 组件

```tsx
// ✅ 正确：使用 shadcn/ui 组件
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// ❌ 禁止：直接使用 HTML 表格元素
<table>
  <thead>
    <tr>
      <th>Name</th>
    </tr>
  </thead>
</table>;
```

## 开发流程

### 1. 基础表格开发流程

```tsx
// Step 1: 定义数据类型（必须使用 TypeScript）
interface User {
  id: number;
  name: string;
  email: string;
}

// Step 2: 定义列（使用 ColumnDef 泛型）
const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: '姓名',
  },
  // ... 其他列
];

// Step 3: 创建表格实例
const table = useReactTable({
  data,
  columns,
  getCoreRowModel: getCoreRowModel(),
});

// Step 4: 渲染表格（使用 shadcn/ui + flexRender）
<Table>
  <TableHeader>
    {table.getHeaderGroups().map(headerGroup => (
      <TableRow key={headerGroup.id}>
        {headerGroup.headers.map(header => (
          <TableHead key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
        ))}
      </TableRow>
    ))}
  </TableHeader>
  <TableBody>
    {table.getRowModel().rows.map(row => (
      <TableRow key={row.id}>
        {row.getVisibleCells().map(cell => (
          <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
        ))}
      </TableRow>
    ))}
  </TableBody>
</Table>;
```

### 2. 功能集成决策树

```
需求分析
   ↓
静态数据展示？
   ├─ 是 → 使用 shadcn/ui Table 组件（无需 TanStack Table）
   └─ 否 → 继续
      ↓
需要排序/筛选/分页？
   ├─ 是 → 使用 TanStack Table + shadcn/ui
   └─ 否 → 使用 shadcn/ui Table 组件
      ↓
数据量规模？
   ├─ < 100 行 → 客户端处理，无需虚拟化
   ├─ 100-1000 行 → 客户端处理，考虑虚拟化
   └─ > 1000 行 → 强烈建议虚拟化或服务端处理
      ↓
需要拖拽排序？
   ├─ 是 → 集成 @dnd-kit
   └─ 否 → 完成
      ↓
服务端处理？
   ├─ 是 → manualPagination/manualSorting/manualFiltering = true
   └─ 否 → 完成
```

## 核心 API 使用规范

### useReactTable 配置

```tsx
const table = useReactTable({
  // 必需配置
  data, // 数据源
  columns, // 列定义
  getCoreRowModel: getCoreRowModel(), // 核心行模型（必需）

  // 状态管理（受控模式推荐）
  state: {
    sorting,
    columnFilters,
    columnVisibility,
    rowSelection,
    pagination,
  },

  // 事件处理
  onSortingChange: setSorting,
  onColumnFiltersChange: setColumnFilters,
  onColumnVisibilityChange: setColumnVisibility,
  onRowSelectionChange: setRowSelection,
  onPaginationChange: setPagination,

  // 功能启用
  enableRowSelection: true,
  enableColumnFilters: true,
  enableSorting: true,

  // Row Models（按需启用）
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getFacetedRowModel: getFacetedRowModel(),
  getFacetedUniqueValues: getFacetedUniqueValues(),

  // 其他配置
  getRowId: row => row.id.toString(), // 自定义行 ID
  manualPagination: false, // 服务端分页
  manualSorting: false, // 服务端排序
  manualFiltering: false, // 服务端筛选
});
```

### 列定义规范

```tsx
const columns: ColumnDef<DataType>[] = [
  {
    // 方式1：简单字段访问（推荐）
    accessorKey: 'name',
    header: '姓名',
  },
  {
    // 方式2：自定义访问器（复杂逻辑）
    accessorFn: row => `${row.firstName} ${row.lastName}`,
    id: 'fullName',
    header: '全名',
  },
  {
    // 方式3：非数据列（操作列）
    id: 'actions',
    header: '操作',
    cell: ({ row }) => <ActionButtons row={row} />,
    enableSorting: false,
    enableHiding: false,
  },
];
```

### 自定义单元格渲染

```tsx
{
  accessorKey: 'status',
  header: '状态',
  cell: ({ row }) => {
    const status = row.original.status;
    return <Badge variant={status === 'active' ? 'success' : 'destructive'}>{status === 'active' ? '激活' : '禁用'}</Badge>;
  },
}
```

### 必须使用 flexRender

```tsx
// ✅ 正确：使用 flexRender
<TableHead>{flexRender(header.column.columnDef.header, header.getContext())}</TableHead>

// ❌ 错误：直接渲染
<TableHead>{header.column.columnDef.header}</TableHead>
```

**原因**：`flexRender` 支持字符串、函数、组件等多种类型，并自动传递正确的 context。

## 常用功能实现

### 排序

```tsx
const [sorting, setSorting] = useState<SortingState>([]);

const table = useReactTable({
  data,
  columns,
  state: { sorting },
  onSortingChange: setSorting,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
});

// 可排序列头
{
  accessorKey: 'name',
  header: ({ column }) => (
    <Button variant='ghost' onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
      姓名
      <ArrowUpDown className='ml-2 size-4' />
    </Button>
  ),
}
```

### 筛选

```tsx
const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

const table = useReactTable({
  data,
  columns,
  state: { columnFilters },
  onColumnFiltersChange: setColumnFilters,
  getCoreRowModel: getCoreRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
});

// UI 中使用
<Input
  value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
  onChange={e => table.getColumn('name')?.setFilterValue(e.target.value)}
  placeholder='搜索姓名...'
/>;
```

### 分页

```tsx
const [pagination, setPagination] = useState({
  pageIndex: 0,
  pageSize: 10,
});

const table = useReactTable({
  data,
  columns,
  state: { pagination },
  onPaginationChange: setPagination,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
});

// 分页控制
<Button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
  上一页
</Button>
<Button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
  下一页
</Button>
```

### 行选择

```tsx
const [rowSelection, setRowSelection] = useState({});

const table = useReactTable({
  data,
  columns,
  state: { rowSelection },
  enableRowSelection: true,
  onRowSelectionChange: setRowSelection,
  getCoreRowModel: getCoreRowModel(),
});

// 选择列定义
{
  id: 'select',
  header: ({ table }) => (
    <Checkbox
      checked={table.getIsAllPageRowsSelected()}
      onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
      aria-label='全选'
    />
  ),
  cell: ({ row }) => (
    <Checkbox checked={row.getIsSelected()} onCheckedChange={value => row.toggleSelected(!!value)} aria-label='选择行' />
  ),
  enableSorting: false,
  enableHiding: false,
}
```

### 拖拽排序

**必需依赖**：`@dnd-kit/core`, `@dnd-kit/sortable`

```tsx
import { DndContext, closestCenter, useSensor, useSensors, MouseSensor, TouchSensor } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const [data, setData] = useState(initialData);
const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor));

const handleDragEnd = event => {
  const { active, over } = event;
  if (active && over && active.id !== over.id) {
    setData(data => {
      const oldIndex = data.findIndex(item => item.id === active.id);
      const newIndex = data.findIndex(item => item.id === over.id);
      return arrayMove(data, oldIndex, newIndex);
    });
  }
};

// 渲染
<DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors}>
  <Table>
    <TableBody>
      <SortableContext items={data.map(item => item.id)} strategy={verticalListSortingStrategy}>
        {table.getRowModel().rows.map(row => (
          <DraggableRow key={row.id} row={row} />
        ))}
      </SortableContext>
    </TableBody>
  </Table>
</DndContext>;
```

## TypeScript 类型安全

### 必须使用泛型

```tsx
// ✅ 正确：使用泛型确保类型安全
interface User {
  id: number;
  name: string;
  email: string;
}

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name', // ✅ TypeScript 会自动提示 User 的字段
    header: '姓名',
    cell: info => info.getValue(), // ✅ 类型推导为 string
  },
];

const table = useReactTable<User>({
  data, // ✅ 类型必须是 User[]
  columns,
  getCoreRowModel: getCoreRowModel(),
});

// ❌ 错误：不使用泛型
const columns: ColumnDef<any>[] = []; // 类型不安全
```

## 性能优化规范

### 缓存数据和列定义

```tsx
// ✅ 必须使用 useMemo 缓存
const data = useMemo(() => fetchedData, [fetchedData]);

const columns = useMemo<ColumnDef<User>[]>(
  () => [
    {
      accessorKey: 'name',
      header: '姓名',
    },
    // ... 其他列
  ],
  []
);
```

### 虚拟化（大数据集）

**使用场景**：数据量 > 1000 行

**依赖**：`@tanstack/react-virtual`

```tsx
import { useVirtualizer } from '@tanstack/react-virtual';

const tableContainerRef = useRef<HTMLDivElement>(null);
const { rows } = table.getRowModel();

const rowVirtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => tableContainerRef.current,
  estimateSize: () => 50, // 每行高度
  overscan: 10, // 预渲染行数
});
```

### 服务端处理（大数据集）

```tsx
const table = useReactTable({
  data: data?.rows ?? [],
  columns,
  pageCount: data?.pageCount ?? -1, // 总页数由服务端返回
  state: { pagination },
  onPaginationChange: setPagination,
  getCoreRowModel: getCoreRowModel(),
  manualPagination: true, // ✅ 关键：启用服务端分页
  manualSorting: true, // ✅ 服务端排序
  manualFiltering: true, // ✅ 服务端筛选
});
```

## 无障碍性规范

### 语义化 HTML

```tsx
<Table>
  <TableCaption>用户列表</TableCaption> {/* ✅ 提供表格说明 */}
  <TableHeader>{/* 表头 */}</TableHeader>
  <TableBody>{/* 表体 */}</TableBody>
</Table>
```

### ARIA 属性

```tsx
// ✅ 必须提供 aria-label
<Checkbox checked={row.getIsSelected()} onCheckedChange={value => row.toggleSelected(!!value)} aria-label='选择行' />

<Button variant='ghost' size='icon' aria-label='打开菜单'>
  <IconDotsVertical aria-hidden='true' /> {/* ✅ 装饰性图标隐藏 */}
</Button>

// ✅ 屏幕阅读器专用文本
<span className='sr-only'>Go to first page</span>
```

## 命名规范

### 组件命名

```tsx
// ✅ 推荐：使用描述性名称
DataTable;
DataTablePagination;
DataTableColumnHeader;
DataTableToolbar;
DataTableViewOptions;

// ❌ 避免：过于简短或模糊
Table;
Pagination;
Header;
```

### 列 ID 命名

```tsx
// ✅ 推荐：使用 camelCase
const columns: ColumnDef<User>[] = [
  { id: 'userId', accessorKey: 'id', header: 'ID' },
  { id: 'userName', accessorKey: 'name', header: '姓名' },
  { id: 'userEmail', accessorKey: 'email', header: '邮箱' },
];

// ❌ 避免：使用特殊字符或空格
{
  id: 'user-id';
} // 不推荐
{
  id: 'user name';
} // 错误
```

### State 命名

```tsx
// ✅ 推荐：描述性变量名
const [sorting, setSorting] = useState<SortingState>([]);
const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
const [globalFilter, setGlobalFilter] = useState('');
const [rowSelection, setRowSelection] = useState({});

// ❌ 避免：缩写或模糊命名
const [s, setS] = useState([]);
```

## 文件组织

```
src/components/
├── data-table/                    # DataTable 相关组件
│   ├── data-table.tsx            # 主组件
│   ├── data-table-column-header.tsx
│   ├── data-table-faceted-filter.tsx
│   ├── data-table-pagination.tsx
│   ├── data-table-row-actions.tsx
│   ├── data-table-toolbar.tsx
│   ├── data-table-view-options.tsx
│   └── index.ts                  # 统一导出
├── ui/
│   ├── table.tsx                 # shadcn/ui 基础组件
│   └── ...
└── ...
```

## 错误处理

### 空状态

```tsx
<TableBody>
  {table.getRowModel().rows.length ? (
    table.getRowModel().rows.map(row => <TableRow key={row.id}>{/* 行内容 */}</TableRow>)
  ) : (
    <TableRow>
      <TableCell colSpan={columns.length} className='h-24 text-center'>
        <div className='flex flex-col items-center justify-center'>
          <FileQuestion className='size-12 text-muted-foreground' />
          <p className='mt-2 text-sm text-muted-foreground'>暂无数据</p>
        </div>
      </TableCell>
    </TableRow>
  )}
</TableBody>
```

### 加载错误

```tsx
if (error) {
  return (
    <div className='flex flex-col items-center justify-center p-8'>
      <AlertCircle className='size-12 text-destructive' />
      <h3 className='mt-4 text-lg font-semibold'>加载失败</h3>
      <p className='mt-2 text-sm text-muted-foreground'>{error.message}</p>
      <Button className='mt-4' onClick={() => window.location.reload()}>
        重试
      </Button>
    </div>
  );
}
```

## 常见问题速查

### Q1: 为什么必须使用 flexRender？

**A**: `flexRender` 支持多种类型（string、function、Component）并自动传递正确的 context，确保类型安全。

### Q2: 如何实现服务端分页？

**A**: 设置 `manualPagination: true`，并从服务端返回 `pageCount`。

### Q3: 数据量多大需要虚拟化？

**A**:

- < 100 行：无需虚拟化
- 100-1000 行：考虑虚拟化
- \> 1000 行：强烈建议虚拟化

### Q4: 受控状态 vs 非受控状态？

**A**: 推荐使用受控状态，便于：

- 与 URL 参数同步
- 持久化到 localStorage
- 在组件外部访问状态

## 参考资源

- **完整文档**：`/docs/TANSTACK_TABLE_GUIDE.md`
- **项目示例**：`/src/components/data-table.tsx`
- **TanStack Table 官方文档**：https://tanstack.com/table/latest
- **shadcn/ui DataTable 文档**：https://ui.shadcn.com/docs/components/data-table

---

**最后更新**：2025年10月29日

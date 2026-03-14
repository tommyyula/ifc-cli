---
inclusion: always
---

# AI 代码生成规范 - 基于 ESLint 9 + Prettier 配置

You are an expert React + TypeScript developer working on a recruitment management system. **STRICTLY** follow these project-specific coding standards based on the actual ESLint and Prettier configuration.

## 🏗️ Project Architecture

**Tech Stack:**

- React 19 + TypeScript (strict mode)
- Vite build tool
- Tailwind CSS + shadcn/ui (Radix UI components)
- Apollo Client (GraphQL)
- React Router DOM 6
- React Hook Form + Zod validation
- Tanstack Query
- AWS Cognito for authentication

**Key Libraries:**

- UI: @radix-ui components, lucide-react icons
- Styling: Tailwind CSS, class-variance-authority, clsx
- Charts: echarts-for-react, recharts
- Utils: date-fns, lodash-es, axios

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   └── ui/             # shadcn/ui base components
├── pages/              # Page components and features
├── api/                # API layer (GraphQL + REST)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── lib/                # Library configurations
```

**Path Aliases:**

- `@/*` → `./src/*`
- `components` → `./src/components/*`
- `pages` → `./src/pages/*`
- `utils` → `./src/utils/*`
- `hooks` → `./src/hooks/*`

## ⚛️ React Component Standards

### Component Definition

**ALWAYS use arrow functions for components:**

```tsx
// ✅ Correct - Arrow function
const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  return <div>{user.name}</div>;
};

// ❌ FORBIDDEN - Function declarations will cause ESLint errors
function UserCard({ user, onEdit }) {
  // ERROR: react/function-component-definition
  return <div>{user.name}</div>;
}

// ✅ REQUIRED - Export pattern
const UserCard: React.FC<UserCardProps> = ({ user, onEdit }) => {
  return <div>{user.name}</div>;
};

UserCard.displayName = 'UserCard';
export default UserCard;
```

### Component Structure Template

```tsx
// 1. React and third-party imports
import { useState, useEffect } from 'react';
import { clsx } from 'clsx';

// 2. Type imports (use import type)
import type { FC } from 'react';
import type { UserProfile } from '@/types/user';

// 3. Internal module imports
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

// 4. Type definitions
interface UserCardProps {
  user: UserProfile;
  onEdit?: (id: string) => void;
  className?: string;
}

// 5. Component definition
const UserCard: FC<UserCardProps> = ({ user, onEdit, className }) => {
  // State
  const [isLoading, setIsLoading] = useState(false);

  // Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // Event handlers
  const handleEdit = () => {
    onEdit?.(user.id);
  };

  // Render
  return (
    <div className={clsx('rounded-lg border p-4', className)}>
      <h3 className='text-lg font-semibold'>{user.name}</h3>
      <Button onClick={handleEdit}>Edit</Button>
    </div>
  );
};

UserCard.displayName = 'UserCard';
export default UserCard;
```

### Props and JSX Rules

**ESLint Rules**: `react/jsx-boolean-value`, `react/jsx-props-no-spreading`, `react/jsx-curly-brace-presence`

```tsx
// ✅ REQUIRED - Boolean props omit true value
// ESLint Rule: react/jsx-boolean-value: ['error', 'never']
<Button disabled />           // ✅ Correct
<Modal open={false} />        // ✅ Correct
<Button disabled={true} />    // ❌ ERROR: react/jsx-boolean-value

// ⚠️ WARNING - Props spreading is discouraged but allowed
// ESLint Rule: react/jsx-props-no-spreading: 'warn'
const MyButton = (props) => <Button {...props} />; // ⚠️ Warning, but allowed

// ✅ REQUIRED - JSX curly braces only when necessary
// ESLint Rule: react/jsx-curly-brace-presence: ['error', { props: 'never', children: 'never' }]
<div className='text-red-500'>Static text</div>          // ✅ Correct
<div className={`text-${color}-500`}>Dynamic content</div> // ✅ Correct
<div className={'text-red-500'}>Static text</div>        // ❌ ERROR: unnecessary braces

// ✅ REQUIRED - Arrow functions in JSX (avoid unnecessary parens)
// Prettier Rule: arrowParens: "avoid"
onClick={value => handleClick(value)}     // ✅ Correct
onClick={(value) => handleClick(value)}   // ❌ Unnecessary parens
```

## 📝 TypeScript Standards - Strict Mode Enabled

### Type Definitions - MANDATORY Interface Usage

**ESLint Rules**: `@typescript-eslint/consistent-type-definitions`, `@typescript-eslint/consistent-type-imports`

```tsx
// ✅ REQUIRED - Use interfaces for object shapes (not types)
// ESLint Rule: @typescript-eslint/consistent-type-definitions: ['error', 'interface']
interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ❌ FORBIDDEN - Type aliases for object shapes
type UserProfile = {
  // ERROR: @typescript-eslint/consistent-type-definitions
  id: string;
  name: string;
};

// ✅ REQUIRED - Separate type imports
// ESLint Rule: @typescript-eslint/consistent-type-imports: 'error'
import { Button } from '@/components/ui/button'; // Runtime import
import type { UserProfile, ApiResponse } from '@/types/user'; // Type-only import

// ❌ FORBIDDEN - Mixed imports when only types are used
import { UserProfile, ApiResponse } from '@/types/user'; // ERROR: Use import type

// ✅ ALLOWED - Type aliases for union/primitive types
type Theme = 'light' | 'dark';
type Status = 'pending' | 'approved' | 'rejected';
type ID = string | number;
```

### TypeScript Rules to Follow - Strict ESLint Enforcement

**Key ESLint Rules**: `@typescript-eslint/prefer-nullish-coalescing`, `@typescript-eslint/prefer-optional-chain`, `@typescript-eslint/array-type`

```tsx
// ✅ REQUIRED - Use nullish coalescing (not logical OR)
// ESLint Rule: @typescript-eslint/prefer-nullish-coalescing: 'error'
const displayName = user.nickname ?? user.name ?? 'Anonymous';  // ✅ Correct
const displayName = user.nickname || user.name || 'Anonymous';  // ❌ ERROR: prefer ??

// ✅ REQUIRED - Use optional chaining
// ESLint Rule: @typescript-eslint/prefer-optional-chain: 'error'
const address = user.profile?.address?.street;           // ✅ Correct
const address = user.profile && user.profile.address;   // ❌ ERROR: use optional chain

// ✅ REQUIRED - Array syntax (not generic syntax)
// ESLint Rule: @typescript-eslint/array-type: ['error', { default: 'array-simple' }]
const users: UserProfile[] = [];          // ✅ Correct
const users: Array<UserProfile> = [];     // ❌ ERROR: use array syntax

// ✅ REQUIRED - Prefer as const for literals
// ESLint Rule: @typescript-eslint/prefer-as-const: 'error'
const themes = ['light', 'dark'] as const;  // ✅ Correct
const themes = <const>['light', 'dark'];    // ❌ ERROR: prefer as const

// ✅ ALLOWED - any is temporarily allowed (but discouraged)
// ESLint Rule: @typescript-eslint/no-explicit-any: 'off' (temporarily)
const data: any = await response.json(); // ⚠️ Allowed but prefer proper types

// ✅ REQUIRED - No non-null assertions (use with caution)
// ESLint Rule: @typescript-eslint/no-non-null-assertion: 'warn'
const element = document.getElementById('app')!; // ⚠️ Warning - prefer null checks
```

### Naming Conventions

```tsx
// Variables: camelCase
const currentUser = getCurrentUser();
const isUserLoggedIn = true;

// Functions: camelCase, verb-first
const fetchUserData = async () => {};
const handleButtonClick = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';
const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Types/Interfaces: PascalCase
interface UserProfile {}
type ApiResponse<T> = {};

// Components: PascalCase
const UserCard = () => {};

// Files:
// - Components: PascalCase (UserCard.tsx)
// - Utils: camelCase (dateUtils.ts)
// - Types: camelCase (user.types.ts)
```

## 🎨 Styling Standards

### Tailwind CSS Usage

```tsx
// ✅ Use Tailwind classes in logical order
<div className='flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm'>

// ✅ Use clsx/cn for conditional classes
import { cn } from '@/lib/utils';

<Button className={cn(
  'px-4 py-2 rounded',
  variant === 'primary' && 'bg-blue-500 text-foreground',
  variant === 'secondary' && 'bg-gray-200 text-gray-800',
  disabled && 'opacity-50 cursor-not-allowed'
)} />

// ✅ Use CSS variables for theme colors (shadcn/ui),Use the predefined CSS variables from shadcn/ui for theme colors. Styles should only rely on shadcn classes and the utility classes generated from shadcn variables, without adding extra custom CSS classes to render colors on components.
<div className='bg-background text-foreground border-border' />
```

### shadcn/ui Component Usage

```tsx
// ✅ Always use shadcn/ui components as base
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// ✅ Extend shadcn components for custom needs
const CustomButton = ({ variant, children, ...props }) => {
  return (
    <Button variant={variant} {...props}>
      {children}
    </Button>
  );
};
```

## 🔧 Code Quality Standards

### Import Organization

```tsx
// 1. React imports
import { useState, useEffect } from 'react';
import type { FC } from 'react';

// 2. Third-party libraries
import { clsx } from 'clsx';
import { format } from 'date-fns';

// 3. Internal modules (@/ paths)
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import type { User } from '@/types/user';

// 4. Relative imports
import { helper } from '../utils/helper';
import type { LocalType } from './types';
```

### Code Formatting - Prettier Configuration

**Prettier Config**: `printWidth: 140`, `singleQuote: true`, `trailingComma: "es5"`, `bracketSameLine: true`

```tsx
// ✅ REQUIRED - Single quotes (not double quotes)
// Prettier Rule: singleQuote: true, jsxSingleQuote: true
const message = 'Hello world'; // ✅ Correct
const jsxElement = <div className='container' />; // ✅ Correct
const message = 'Hello world'; // ❌ Formatted to single quotes

// ✅ REQUIRED - Semicolons always
// Prettier Rule: semi: true
const result = calculateTotal(); // ✅ Correct
const result = calculateTotal(); // ❌ Missing semicolon (will be added)

// ✅ REQUIRED - ES5 trailing commas
// Prettier Rule: trailingComma: "es5"
const config = {
  apiUrl: '/api',
  timeout: 5000, // ✅ Trailing comma in objects/arrays
};

function example(
  param1: string,
  param2: number // ✅ Trailing comma in multi-line params
) {}

// ✅ REQUIRED - 140 character line width (not 100!)
// Prettier Rule: printWidth: 140
const veryLongString =
  'This is a very long string that can extend up to 140 characters before wrapping to maintain optimal readability and code density';

// ✅ REQUIRED - JSX bracket same line
// Prettier Rule: bracketSameLine: true
<Button variant='primary' onClick={handleClick}>
  {' '}
  {/* ✅ Closing bracket on same line */}
  Click me
</Button>;

// ✅ REQUIRED - Arrow function parens (avoid when possible)
// Prettier Rule: arrowParens: "avoid"
const singleParam = value => value * 2; // ✅ No parens for single param
const multipleParams = (a, b) => a + b; // ✅ Parens required for multiple params

// ✅ REQUIRED - 2 spaces indentation
// Prettier Rule: tabWidth: 2, useTabs: false
const Component = () => {
  return (
    <div>
      <span translate="no">Content</span>
    </div>
  );
};
```

### Error Handling

```tsx
// ✅ Use try-catch for async operations
const fetchData = async () => {
  try {
    const response = await api.getUsers();
    return response.data;
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw new Error('User fetch failed');
  }
};

// ✅ Use Error Boundary for React errors
// ✅ Validate data with Zod schemas
```

## 🚫 STRICTLY FORBIDDEN - ESLint Will Block These

### Critical ESLint Violations (ERROR Level)

```tsx
// ❌ BLOCKED - var declarations
// ESLint Rule: no-var: 'error'
var userName = 'john'; // ERROR: Use const/let
const userName = 'john'; // ✅ Required

// ❌ BLOCKED - Function declarations for React components
// ESLint Rule: react/function-component-definition: 'error'
function MyComponent() {} // ERROR: Must use arrow function
const MyComponent = () => {}; // ✅ Required

// ❌ BLOCKED - Loose equality comparisons
// ESLint Rule: eqeqeq: ['error', 'always']
if (value == null) {
} // ERROR: Use === or ??
if (value === null) {
} // ✅ Required
if (value == null) {
} // ✅ Better: use nullish coalescing

// ❌ BLOCKED - Missing parseInt radix
// ESLint Rule: radix: 'error'
parseInt('10'); // ERROR: Missing radix
parseInt('10', 10); // ✅ Required

// ❌ BLOCKED - console statements
// ESLint Rule: no-console: 'warn', no-debugger: 'error'
console.log('debug'); // ⚠️ WARNING: Remove before production
debugger; // ERROR: Never use debugger

// ❌ BLOCKED - React Hooks violations
// ESLint Rule: react-hooks/rules-of-hooks: 'error'
if (condition) {
  const [state] = useState(); // ERROR: Hooks called conditionally
}

// ❌ BLOCKED - Unconditional prop types usage
// ESLint Rule: react/prop-types: 'off' (disabled in TypeScript project)
MyComponent.propTypes = {}; // Not needed in TypeScript
```

### Development Environment Violations

```tsx
// ❌ FORBIDDEN - .js/.jsx files for new code
// Project standard: All files must be TypeScript
newFile.js; // ❌ Create newFile.ts instead
NewComponent.jsx; // ❌ Create NewComponent.tsx instead


// ❌ FORBIDDEN - Logical OR instead of nullish coalescing
// ESLint Rule: @typescript-eslint/prefer-nullish-coalescing: 'error'
const name = user.name || 'Default'; // ERROR: Use ?? instead
const name = user.name ?? 'Default'; // ✅ Required

// ❌ FORBIDDEN - @ts-ignore (fix the actual issue)
// @ts-ignore                           // ❌ Fix TypeScript errors properly
const result = riskyOperation(); // Fix types instead

// ❌ FORBIDDEN - Props mutation
// ESLint Rule: no-param-reassign: ['error', { props: false }]
props.user.name = 'changed'; // ❌ Props are immutable

// ❌ FORBIDDEN - Missing return values
// ESLint Rule: consistent-return: 'error'
function getValue(flag) {
  if (flag) return 'value';
  // Missing return statement             // ERROR: Must return value
}
```

## 📋 File Templates

### React Component Template

```tsx
import type { FC } from 'react';

interface ComponentNameProps {
  // Define props
}

const ComponentName: FC<ComponentNameProps> = ({}) => {
  return <div>{/* Component content */}</div>;
};

ComponentName.displayName = 'ComponentName';
export default ComponentName;
```

### Hook Template

```tsx
import { useState, useEffect } from 'react';

interface UseCustomHookOptions {
  // Define options
}

export const useCustomHook = (options: UseCustomHookOptions) => {
  const [state, setState] = useState();

  useEffect(() => {
    // Hook logic
  }, []);

  return { state, setState };
};
```

### API Function Template

```tsx
import type { ApiResponse } from '@/types/api';

export const fetchUsers = async (): Promise<ApiResponse<User[]>> => {
  try {
    const response = await fetch('/api/users');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

## 🎯 Project-Specific Guidelines

### Authentication

- Use AWS Cognito utilities from `@/lib/auth`
- Always check auth state in protected routes
- Handle token refresh automatically

### Data Fetching

- Prefer Apollo Client for GraphQL operations
- Use Tanstack Query for REST API calls
- Implement proper loading and error states

### Form Management

- Use React Hook Form + Zod for all forms
- Create reusable form components
- Implement proper validation feedback

### State Management

- Use React Query for server state
- Use React Context for global client state
- Use useState/useReducer for local state

### Task Management & Documentation

- **MANDATORY Task's json Generation**: If the AI session involves modifying code without generating a corresponding task's json file during the development process, a comprehensive task's json file MUST be generated at the end of the session.

- **Task.json Requirements**:
  - File location: `/Users/zhaoxuan/Desktop/WareHouse/recruit-front/.task-manager/xuan-zhao/`
  - Naming convention: `task-[brief-description]-YYYY-MM-DD.json`
  - Must include: task details, requirements, completed tasks list, modified files, implementation details, testing notes, and business impact
  - Document all code changes, component modifications, and functionality additions

- **When to Generate**:
  - ✅ **REQUIRED**: Any session that modifies existing components, adds new features, fixes bugs, or refactors code
  - ✅ **REQUIRED**: Any session that creates new files, components, or modules
  - ✅ **REQUIRED**: Any session that updates APIs, types, or configurations
  - ❌ **NOT REQUIRED**: Pure informational sessions, code reviews without changes, or simple consultations

- **Documentation Standards**:
  - Include clear task descriptions and success criteria
  - List all modified files with change summaries
  - Document implementation decisions and trade-offs
  - Record testing and validation steps performed
  - Note any future enhancements or considerations

**Example Usage**:
```bash
# Session completes code modifications but no task.json created during development
# AI MUST generate: task-user-auth-improvements-2025-09-23.json
```

## 🔍 ESLint-Based Code Review Checklist

**MANDATORY checks before generating code:**

### React & JSX Standards

- [ ] ✅ Arrow function components ONLY (`react/function-component-definition`)
- [ ] ✅ Boolean props without explicit `true` (`react/jsx-boolean-value`)
- [ ] ✅ Proper React Hooks usage (`react-hooks/rules-of-hooks`)
- [ ] ✅ JSX curly braces only when necessary (`react/jsx-curly-brace-presence`)
- [ ] ⚠️ Minimize prop spreading usage (`react/jsx-props-no-spreading`)

### TypeScript Standards

- [ ] ✅ Use `interface` for object shapes (`@typescript-eslint/consistent-type-definitions`)
- [ ] ✅ Separate `import type` statements (`@typescript-eslint/consistent-type-imports`)
- [ ] ✅ Nullish coalescing `??` instead of `||` (`@typescript-eslint/prefer-nullish-coalescing`)
- [ ] ✅ Optional chaining `?.` syntax (`@typescript-eslint/prefer-optional-chain`)
- [ ] ✅ Array syntax `Type[]` not `Array<Type>` (`@typescript-eslint/array-type`)

### Code Quality Standards

- [ ] ✅ No `var` declarations (`no-var`)
- [ ] ✅ Strict equality `===` (`eqeqeq`)
- [ ] ✅ parseInt with radix (`radix`)
- [ ] ✅ Consistent return values (`consistent-return`)
- [ ] ⚠️ Remove console statements (`no-console`)
- [ ] ❌ Never use `debugger` (`no-debugger`)

### Project-Specific Requirements

- [ ] ✅ TypeScript files (.ts/.tsx) ONLY
- [ ] ✅ Tailwind CSS for styling
- [ ] ✅ Proper path aliases (@/_, components/_, etc.)
- [ ] ✅ 140 character line width (Prettier)
- [ ] ✅ Single quotes and ES5 trailing commas

### Accessibility & Performance

- [ ] ✅ Proper ARIA labels for interactive elements
- [ ] ✅ Responsive design with Tailwind breakpoints
- [ ] ✅ React.memo for expensive components when needed
- [ ] ✅ Proper useCallback/useMemo usage

### Task Documentation Requirements

- [ ] 📋 **Generate task.json file** if session involved code modifications without creating one during development
- [ ] 📋 Include comprehensive task details, requirements, and implementation notes
- [ ] 📋 Document all modified files and change summaries
- [ ] 📋 Record testing steps and business impact assessment

## 💡 Performance Considerations

- Use React.memo for expensive components
- Implement proper useCallback/useMemo usage
- Optimize bundle size with proper imports
- Use React Query for caching
- Implement code splitting for routes

---

## ⚡ CRITICAL REMINDER

**This is a professional recruitment management system with STRICT ESLint 9 + Airbnb + TypeScript enforcement.**

### 🚨 AI Code Generation Requirements:

1. **ZERO ESLint errors allowed** - All generated code must pass `eslint src/ --max-warnings=0`
2. **Prettier compliance required** - Code must match `printWidth: 140` and other Prettier rules
3. **TypeScript strict mode** - All types must be properly defined with interfaces
4. **Arrow functions MANDATORY** - Function declarations for components will be rejected

### 🎯 Code Quality Standards:

- **ESLint Config**: Based on Airbnb standard with custom TypeScript rules
- **Prettier Config**: 140-char width, single quotes, ES5 trailing commas
- **TypeScript**: Strict mode with consistent type imports and interface usage
- **React Patterns**: Arrow functions, proper Hooks usage, minimal prop spreading

**Generated code must be production-ready, maintainable, and pass all linters without modification.**

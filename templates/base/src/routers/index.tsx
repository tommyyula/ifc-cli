import { createBrowserRouter } from 'react-router-dom';
import type { ElementType } from 'react';
import { LayoutDashboard, Users, FileText, Settings, Bell } from 'lucide-react';

// Layouts
import MainLayout from '@/layouts/MainLayout';

// Pages
import Dashboard from '@/pages/Dashboard';
import UsersPage from '@/pages/Users';
import DocumentsPage from '@/pages/Documents';
import SettingsPage from '@/pages/Settings';
import NotificationsPage from '@/pages/Notifications';
import NotFound from '@/pages/NotFound';

/**
 * 路由配置接口 / Route configuration interface
 */
export interface AppNavItem {
  title: string;
  path: string;
  icon?: ElementType;
  showNav?: boolean;
  [key: string]: unknown;
}

/**
 * 路由配置 / Router configuration
 *
 * 添加新页面步骤 / Steps to add a new page:
 * 1. 在 src/pages/ 下创建页面组件 / Create page component in src/pages/
 * 2. 在下方 children 数组中添加路由配置 / Add route config in children array below
 * 3. 如需显示在侧边栏，设置 showNav: true 并配置 icon / Set showNav: true and icon for sidebar
 * 4. 在 src/components/app-sidebar.tsx 的 navSections 中添加导航项 / Add nav item in app-sidebar.tsx navSections
 */
const routerConfig = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        title: 'Dashboard',
        icon: LayoutDashboard,
        showNav: true,
      },
      {
        path: 'users',
        element: <UsersPage />,
        title: 'Users',
        icon: Users,
        showNav: true,
      },
      {
        path: 'documents',
        element: <DocumentsPage />,
        title: 'Documents',
        icon: FileText,
        showNav: true,
      },
      {
        path: 'notifications',
        element: <NotificationsPage />,
        title: 'Notifications',
        icon: Bell,
        showNav: true,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
        title: 'Settings',
        icon: Settings,
        showNav: true,
      },
      // 添加更多路由 / Add more routes here
      // {
      //   path: 'your-page',
      //   element: <YourPage />,
      //   title: 'Your Page',
      //   icon: YourIcon,
      //   showNav: true,
      // },
      {
        path: '*',
        element: <NotFound />,
        title: 'Not Found',
        showNav: false,
      },
    ],
  },
];

export const APP_NAV_ITEMS: AppNavItem[] = routerConfig[0].children as AppNavItem[];
export const router = createBrowserRouter(routerConfig);

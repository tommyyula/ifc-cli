import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Settings,
  ChevronRight,
  Search,
  ChevronsUpDown,
  FileText,
  Bell,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
}

interface NavSection {
  label: string;
  items: NavItem[];
  collapsible?: boolean;
  defaultOpen?: boolean;
}

const APP_BASE = '';

// 导航配置 - 可以根据项目需求修改 / Navigation config - modify based on project needs
const navSections: NavSection[] = [
  {
    label: 'OVERVIEW',
    collapsible: true,
    defaultOpen: true,
    items: [
      { title: 'Dashboard', href: `${APP_BASE}/`, icon: LayoutDashboard },
      { title: 'Users', href: `${APP_BASE}/users`, icon: Users },
      { title: 'Documents', href: `${APP_BASE}/documents`, icon: FileText },
    ],
  },
  // 添加更多导航分组 / Add more navigation sections
  // {
  //   label: 'MANAGEMENT',
  //   collapsible: true,
  //   defaultOpen: false,
  //   items: [
  //     { title: 'Projects', href: `${APP_BASE}/projects`, icon: Folder },
  //     { title: 'Tasks', href: `${APP_BASE}/tasks`, icon: CheckSquare },
  //   ],
  // },
];

const systemItems: NavItem[] = [
  { title: 'Notifications', href: `${APP_BASE}/notifications`, icon: Bell, badge: 3 },
  { title: 'Settings', href: `${APP_BASE}/settings`, icon: Settings },
];

const useSectionOpenState = (sections: NavSection[], pathname: string, isActive: (href: string) => boolean) => {
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const section of sections) {
      initial[section.label] = section.defaultOpen ?? false;
    }
    return initial;
  });

  React.useEffect(() => {
    setOpenSections(prev => {
      const next = { ...prev };
      for (const section of sections) {
        if (!next[section.label] && section.items.some(item => isActive(item.href))) {
          next[section.label] = true;
        }
      }
      return next;
    });
  }, [sections, pathname, isActive]);

  const toggle = React.useCallback((label: string, open: boolean) => {
    setOpenSections(prev => ({ ...prev, [label]: open }));
  }, []);

  return { openSections, toggle };
};

const AppSidebar: React.FC = () => {
  const { pathname } = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const isActive = React.useCallback(
    (href: string) => {
      if (href === '/' || href === APP_BASE || href === `${APP_BASE}/`) {
        return pathname === '/' || pathname === APP_BASE || pathname === `${APP_BASE}/`;
      }
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const { openSections, toggle } = useSectionOpenState(navSections, pathname, isActive);

  return (
    <Sidebar collapsible='icon' className='border-r border-sidebar-border'>
      <SidebarHeader className='pb-0'>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size='lg' asChild>
              <Link to='/'>
                <div className='flex items-center justify-center rounded-lg bg-primary/15 text-primary size-8'>
                  <LayoutDashboard className='size-4' />
                </div>
                <div className='flex flex-col gap-0.5 leading-none'>
                  <span className='font-semibold text-sm'><%= projectName %></span>
                  <span className='text-xs text-muted-foreground'>Dashboard</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        {!collapsed && (
          <div className='px-2 pt-2'>
            <div className='relative'>
              <Search className='absolute left-2.5 top-2.5 size-4 text-muted-foreground' />
              <Input placeholder='Search...' className='pl-8 h-9 bg-sidebar-accent border-none text-sm' />
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className='pt-2'>
        {navSections.map(section => (
          <Collapsible
            key={section.label}
            open={openSections[section.label]}
            onOpenChange={open => toggle(section.label, open)}
            className='group/collapsible'>
            <SidebarGroup className='py-0'>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className='group/label flex w-full items-center gap-2 text-[10px] font-semibold tracking-wider text-muted-foreground hover:text-foreground transition-colors'>
                  {section.label}
                  <ChevronRight className='ml-auto size-3.5 transition-transform group-data-[state=open]/collapsible:rotate-90' />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {section.items.map(item => (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.title} className='h-8'>
                          <Link to={item.href}>
                            <item.icon className='size-4' />
                            <span className='text-[13px]'>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                        {item.badge && (
                          <SidebarMenuBadge className='bg-primary/15 text-primary text-[10px] font-medium border-0'>
                            {item.badge}
                          </SidebarMenuBadge>
                        )}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}

        {/* System section */}
        <SidebarGroup className='py-0 mt-auto'>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map(item => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.title} className='h-8'>
                    <Link to={item.href}>
                      <item.icon className='size-4' />
                      <span className='text-[13px]'>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.badge && (
                    <SidebarMenuBadge className='bg-primary/15 text-primary text-[10px] font-medium border-0'>
                      {item.badge}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size='lg' className='cursor-pointer'>
                  <Avatar className='size-8 rounded-lg'>
                    <AvatarFallback className='rounded-lg bg-primary/15 text-primary text-xs font-semibold'>AD</AvatarFallback>
                  </Avatar>
                  <div className='flex flex-col gap-0.5 leading-none text-left'>
                    <span className='text-sm font-medium'>Admin User</span>
                    <span className='text-xs text-muted-foreground'>admin@example.com</span>
                  </div>
                  <ChevronsUpDown className='ml-auto size-4 text-muted-foreground' />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='start' side='top' className='w-[--radix-dropdown-menu-trigger-width]'>
                <DropdownMenuItem>Account Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

AppSidebar.displayName = 'AppSidebar';
export { AppSidebar };

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import { Laptop, Moon, Sun } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

interface BreadcrumbItemType {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItemType[];
  actions?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, description, breadcrumbs = [], actions }) => {
  const { theme, setTheme } = useTheme();

  return (
    <div className='border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10'>
      <div className='flex items-center gap-2 px-6 h-12'>
        <SidebarTrigger className='-ml-2' />
        <Separator orientation='vertical' className='h-4' />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href='/'>Home</BreadcrumbLink>
            </BreadcrumbItem>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className='contents'>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {crumb.href ? (
                    <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </span>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <div className='ml-auto flex items-center gap-2'>
          <div className='flex items-center bg-muted rounded-full p-1'>
            <Button
              variant={theme === 'system' ? 'default' : 'ghost'}
              size='icon'
              className='h-8 w-8 rounded-full'
              onClick={() => setTheme('system')}>
              <Laptop className='h-4 w-4' />
            </Button>
            <Button
              variant={theme === 'light' ? 'default' : 'ghost'}
              size='icon'
              className='h-8 w-8 rounded-full'
              onClick={() => setTheme('light')}>
              <Sun className='h-4 w-4' />
            </Button>
            <Button
              variant={theme === 'dark' ? 'default' : 'ghost'}
              size='icon'
              className='h-8 w-8 rounded-full'
              onClick={() => setTheme('dark')}>
              <Moon className='h-4 w-4' />
            </Button>
          </div>
        </div>
      </div>
      <div className='flex items-center justify-between px-6 pb-4'>
        <div>
          <h1 className='text-2xl font-semibold tracking-tight text-balance'>{title}</h1>
          {description && <p className='text-sm text-muted-foreground mt-1'>{description}</p>}
        </div>
        {actions && <div className='flex items-center gap-2'>{actions}</div>}
      </div>
    </div>
  );
};

PageHeader.displayName = 'PageHeader';
export { PageHeader };
export type { PageHeaderProps, BreadcrumbItemType };

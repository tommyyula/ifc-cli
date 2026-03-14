import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

export const AppLayoutShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className='flex-1 min-h-svh overflow-auto'>{children}</main>
    </SidebarProvider>
  );
};

AppLayoutShell.displayName = 'AppLayoutShell';

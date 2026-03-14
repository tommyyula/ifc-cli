/*
 * @Author: zhaoxuan (zhaoxuan@quickcep.com)
 * @LastEditors: zhaoxuan (zhaoxuan@quickcep.com)
 * @Date: 2026-03-02 11:30:15
 * @Description:
 * @LastEditDescription:
 * @LastEditTime: 2026-03-05 16:54:38
 */
import { Outlet } from 'react-router-dom';
import { ViewModeProvider } from '@/components/view-mode-context';
import { AppLayoutShell } from '@/components/app-layout-shell';

const NewLayout = () => {
  return (
    <ViewModeProvider>
      <AppLayoutShell>
        <Outlet />
      </AppLayoutShell>
    </ViewModeProvider>
  );
};

NewLayout.displayName = 'NewLayout';
export default NewLayout;

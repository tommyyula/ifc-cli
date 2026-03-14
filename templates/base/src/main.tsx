import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/routers';
import './index.css';
import { Providers } from '@/components/providers';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <ThemeProvider defaultTheme='dark' storageKey='app-ui-theme'>
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </Providers>
  </StrictMode>
);

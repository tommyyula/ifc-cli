import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create QueryClient instance with global default options
// 创建 QueryClient 实例，配置全局默认选项
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Disable auto refetch on window focus
      // 关闭窗口焦点时自动重新获取数据
      refetchOnWindowFocus: false,
      // Data is considered fresh for 3 seconds
      // 3秒内数据被认为是新鲜的
      staleTime: 3000,
      // Unused data is garbage collected after 1 minute
      // 1分钟后未使用的数据被垃圾回收
      gcTime: 1 * 60 * 1000,
      // Retry once on failure
      // 失败后重试1次
      retry: 1,
    },
  },
});

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

Providers.displayName = 'Providers';

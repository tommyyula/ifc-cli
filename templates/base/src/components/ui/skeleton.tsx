/**
 * 骨架屏组件 / Skeleton Component
 * 用于加载状态占位 / Used for loading state placeholder
 */
import { cn } from '@/lib/utils';

const Skeleton = ({ className, ...props }: React.ComponentProps<'div'>) => {
  return <div data-slot='skeleton' className={cn('bg-accent animate-pulse rounded-md', className)} {...props} />;
};

export { Skeleton };

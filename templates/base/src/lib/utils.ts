import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * 合并 Tailwind CSS 类名 / Merge Tailwind CSS class names
 * @param inputs 类名列表 / Class name list
 * @returns 合并后的类名 / Merged class names
 */
export const cn = (...inputs: ClassValue[]): string => {
  return twMerge(clsx(inputs));
};

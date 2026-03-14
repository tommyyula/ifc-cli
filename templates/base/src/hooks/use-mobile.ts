/**
 * 移动端检测 Hook / Mobile Detection Hook
 * 用于检测当前设备是否为移动端 / Used to detect if current device is mobile
 */
import * as React from 'react';

const MOBILE_BREAKPOINT = 768;

/**
 * 检测是否为移动端设备 / Detect if device is mobile
 * @returns 是否为移动端 / Whether device is mobile
 */
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener('change', onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
};

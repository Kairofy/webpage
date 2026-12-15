import { useEffect } from 'react';

interface UseSidebarResizeProps {
  isMobileOpen?: boolean;
  isExpanded: boolean;
}

export const useSidebarResize = ({ isMobileOpen }: UseSidebarResizeProps) => {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const updateSidebarWidth = () => {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop) {
        document.documentElement.style.setProperty(
          '--sidebar-width',
          isMobileOpen ? '256px' : '0px'
        );
      } else {
        document.documentElement.style.setProperty('--sidebar-width', '0px');
      }
    };

    updateSidebarWidth();
    window.addEventListener('resize', updateSidebarWidth);
    return () => window.removeEventListener('resize', updateSidebarWidth);
  }, [isMobileOpen]);
};

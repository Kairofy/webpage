import { useEffect } from 'react';

interface UseSidebarResizeProps {
  isMobileOpen?: boolean;
  isExpanded: boolean;
}

export const useSidebarResize = ({ isMobileOpen, isExpanded }: UseSidebarResizeProps) => {
  useEffect(() => {
    const handleResize = () => {
      // Logic for future resize-specific side effects can go here
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileOpen, isExpanded]);

  useEffect(() => {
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
  }, [isExpanded, isMobileOpen]);
};

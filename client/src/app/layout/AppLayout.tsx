import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useIsMobile } from '@/hooks/use-mobile';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 1024 : true
  );
  const location = useLocation();
  const isMobile = useIsMobile(1024);

  // Auto-close mobile drawer when navigating on mobile
  useEffect(() => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname, isMobile]);

  const handleMenuClick = () => {
    setIsSidebarOpen((prev) => !prev);

    if (isMobile) {
      setIsSidebarCollapsed(false);
    }
  };

  return (
    <div className={styles.layout}>
      <Topbar
        onMenuClick={handleMenuClick}
        isMenuOpen={isSidebarOpen}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <div className={`${styles.container} ${isSidebarCollapsed ? styles.collapsed : ''} ${!isSidebarOpen ? styles.hiddenSidebar : ''}`}>
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        {isSidebarOpen && isMobile && (
          <button
            type="button"
            className={styles.backdrop}
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close navigation menu"
          />
        )}
        <motion.main
          className={styles.main}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};


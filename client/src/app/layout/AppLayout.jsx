import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import styles from './AppLayout.module.css';

export const AppLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 1024 : true
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 1024;
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname]);

  const handleMenuClick = () => {
    const isMobile = window.innerWidth <= 1024;

    if (isMobile) {
      setIsSidebarOpen((prev) => !prev);
      setIsSidebarCollapsed(false);
    } else {
      setIsSidebarCollapsed((prev) => !prev);
      setIsSidebarOpen(true);
    }
  };

  return (
    <div className={styles.layout}>
      <Topbar
        onMenuClick={handleMenuClick}
        isMenuOpen={isSidebarOpen}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <div className={`${styles.container} ${isSidebarCollapsed ? styles.collapsed : ''}`}>
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed((prev) => !prev)}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        {isSidebarOpen && (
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

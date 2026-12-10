import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileSidebar from './MobileSidebar';

export const PageContainer = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      {/* Desktop Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Mobile Drawer */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div
        className={`main-wrapper ${
          isSidebarCollapsed ? 'sidebar-collapsed' : 'sidebar-open'
        }`}
      >
        <Header onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
};

export default PageContainer;

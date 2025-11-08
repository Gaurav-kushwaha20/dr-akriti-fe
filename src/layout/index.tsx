import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar';
import Header from './header/Header';

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="h-screen max-w-[120rem] bg-[#f9f9f9] flex flex-col mx-auto">
      <header className="border-b">
        <Header toggleSidebar={toggleSidebar} />
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isSidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="flex-1 flex flex-col overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;

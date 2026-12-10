import React, { useState } from "react";
import TopMenu from "../components/TopMenu";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  const [isShowSidebar, setIsShowSidebar] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setIsShowSidebar((isVisible) => !isVisible);
      return;
    }

    setIsMobileSidebarOpen((isOpen) => !isOpen);
  };

  return (
    <div className="flex min-h-screen items-start bg-[#F7F4EE]">
      {isMobileSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}
      <Sidebar
        isShowSidebar={isShowSidebar}
        isMobileOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
      <div
        className={`${isShowSidebar ? "lg:ml-65" : "lg:ml-0"} min-w-0 grow transition-all duration-300`}
      >
        <TopMenu onShowSidebar={toggleSidebar} />
        <main className="min-h-screen min-w-0 bg-[#F7F4EE] p-2 sm:p-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;

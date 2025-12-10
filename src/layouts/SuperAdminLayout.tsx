import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";
import { userData } from "@/types/user.type";
import { superAdminMenuItems } from "@/utils/menusList";
import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const SuperAdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { user } = useAuth();

const user  = userData

  if (!user || user.role !== 'super_admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        menuItems={superAdminMenuItems}
        user={user}
      />
      
      <div className="lg:ml-72">
        <Topbar onMenuClick={() => setSidebarOpen(true)} user={user} />
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;
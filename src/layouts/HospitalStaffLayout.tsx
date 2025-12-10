import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";
import { userStaffData } from "@/types/user.type";
import { hospitalStaffMenuItems } from "@/utils/menusList";
import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const HospitalStaffLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { user } = useAuth();

    const user  = userStaffData

  if (!user || user.role !== 'hospital_staff') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        menuItems={hospitalStaffMenuItems}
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

export default HospitalStaffLayout;
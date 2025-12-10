import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";
import { patientData } from "@/types/user.type";
import { patientMenuItems } from "@/utils/menusList";
import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const PatientLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { user } = useAuth();
    const user  = patientData

  if (!user || user.role !== 'patient') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        menuItems={patientMenuItems}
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

export default PatientLayout;
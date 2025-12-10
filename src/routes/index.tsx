/* eslint-disable react-hooks/exhaustive-deps */
import SuperAdminLayout from "@/layouts/SuperAdminLayout";
import SuperAdminDashboard from "@/pages/admin/dashboard";
import Register from "@/pages/register";
import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

const AppRoutes: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const channel = new BroadcastChannel("auth");
    channel.onmessage = (event) => {
      if (event.data.type === "logout") {
        window.location.href = "/login";
      }
    };
    return () => channel.close();
  }, []);

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/admin/dashboard");
    }
  }, [location]);
  return (
    <Routes>
          <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<SuperAdminLayout />}>
          <Route path="dashboard" element={<SuperAdminDashboard />} />
        </Route>
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
};

export default AppRoutes;

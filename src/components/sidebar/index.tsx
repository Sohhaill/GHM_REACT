import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, ChevronDown, Hospital, LogOut } from "lucide-react";

import type { MenuItem, User } from "@/types/user.type";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";

const Sidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  user: User;
}> = ({ isOpen, onClose, menuItems, user }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
//   const { logout } = useAuth();
  const navigate = useNavigate();

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleLogout = () => {
    // logout();
    navigate("/");
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 h-full w-72 bg-(--main-bg-color)
        text-white z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        overflow-y-auto shadow-2xl
      `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Hospital size={28} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">GHMS</h1>
                <p className="text-xs text-white/70">Healthcare System</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden hover:bg-white/10 p-1 rounded"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12 border-2 border-white/30">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-white/70">
                {user.specialty || user.role.replace("_", " ")}
              </p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <div key={item.id}>
              {item.children ? (
                <button
                  onClick={() => toggleExpand(item.id)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg
                    hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-white/70 group-hover:text-white transition-colors">
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">
                        {item.badge}
                      </Badge>
                    )}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        expandedItems.includes(item.id) ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
              ) : (
                <Link
                  to={item.path}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg
                    hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-white/70 group-hover:text-white transition-colors">
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              )}

              {/* Submenu */}
              {item.children && expandedItems.includes(item.id) && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.id}
                      to={child.path}
                      className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg
                        hover:bg-white/5 transition-colors text-white/60 hover:text-white"
                    >
                      <span>{child.icon}</span>
                      <span className="text-sm">{child.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg
              hover:bg-red-500/20 text-red-300 hover:text-red-200 transition-colors"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
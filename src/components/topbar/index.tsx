/* eslint-disable @typescript-eslint/no-explicit-any */
import { Bell, Mail, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import type { User } from "@/types/user.type";

const Topbar: React.FC<{ onMenuClick: () => void; user: User }> = ({ user }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Search Bar */}
      <div className="hidden sm:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder={user.role === 'patient' ? 'Search doctors, services...' : 'Search patients, appointments...'}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={22} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Mail size={22} className="text-gray-600" />
        </button>

        <div className="hidden sm:flex items-center space-x-2 ml-2 pl-2 border-l border-gray-300">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name.split(' ').map((n: any) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-gray-700">{user.name}</p>
            <p className="text-xs text-gray-500">{user.specialty || user.role.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, Users, History } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Log Interaction', path: '/log', icon: <ClipboardList size={20} /> },
    { name: 'HCP Profiles', path: '/hcps', icon: <Users size={20} /> },
    { name: 'History', path: '/history', icon: <History size={20} /> },
  ];

  return (
    <div className="w-[240px] bg-[#0F172A] border-r border-[#334155] flex flex-col fixed h-full">
      <div className="p-6 text-xl font-bold text-[#3B82F6] flex items-center gap-2">
        <div className="w-8 h-8 bg-[#3B82F6] rounded flex items-center justify-center text-white">C</div>
        CRM Assistant
      </div>
      <nav className="flex-1 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 transition-colors ${
                isActive
                  ? 'text-[#3B82F6] border-l-4 border-[#3B82F6] bg-[#1E293B]'
                  : 'text-[#94A3B8] border-l-4 border-transparent hover:text-white hover:bg-[#1E293B]'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-6 border-t border-[#334155]">
        <div className="flex items-center gap-3 text-[#94A3B8]">
          <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center text-white font-bold">
            AR
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Anna Rep</div>
            <div className="text-xs">Field Specialist</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

import React from 'react';
import { Bell, Search } from 'lucide-react';

const Header = ({ title }) => {
  return (
    <header className="h-[72px] bg-[#0F172A] border-b border-[#334155] flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-xl font-bold text-white">{title}</h1>
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
          <input
            type="text"
            placeholder="Search interactions..."
            className="bg-[#1E293B] border border-[#334155] rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#3B82F6] transition-colors w-64"
          />
        </div>
        <button className="relative text-[#94A3B8] hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0F172A]"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;

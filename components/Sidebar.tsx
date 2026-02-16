import React from 'react';
import { LayoutDashboard, Users, Zap, Mail, Settings, PieChart, BarChart3 } from 'lucide-react';

export const Sidebar: React.FC = () => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300 h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex items-center space-x-2 border-b border-slate-800">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
          B
        </div>
        <span className="text-xl font-bold text-white tracking-tight">BusinessWise</span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Platform
        </div>
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
        <NavItem icon={<Users size={20} />} label="My Leads" />
        <NavItem icon={<Zap size={20} />} label="Campaigns" />
        <NavItem icon={<BarChart3 size={20} />} label="Analytics" />
        
        <div className="mt-8 px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Communication
        </div>
        <NavItem icon={<Mail size={20} />} label="Inbox" badge="3" />
        
        <div className="mt-8 px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Configuration
        </div>
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3">
          <img 
            src="https://picsum.photos/seed/user/100" 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-slate-700"
          />
          <div>
            <p className="text-sm font-medium text-white">Alex Morgan</p>
            <p className="text-xs text-slate-500">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; badge?: string }> = ({ icon, label, active, badge }) => (
  <a
    href="#"
    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
        : 'hover:bg-slate-800 hover:text-white'
    }`}
  >
    <div className="flex items-center space-x-3">
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </div>
    {badge && (
      <span className="px-2 py-0.5 rounded-full bg-indigo-500 text-white text-xs font-bold">
        {badge}
      </span>
    )}
  </a>
);

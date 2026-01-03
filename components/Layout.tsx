
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'profile', label: 'My Profile', icon: '👤' },
    { id: 'attendance', label: 'Attendance', icon: '⏰' },
    { id: 'leaves', label: 'Leave Requests', icon: '📅' },
    { id: 'payroll', label: 'Payroll', icon: '💰' },
  ];

  if (user.role === UserRole.ADMIN) {
    menuItems.push({ id: 'admin-mgmt', label: 'Admin Panel', icon: '🛠️' });
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const activeLabel = menuItems.find(i => i.id === activeTab)?.label || 'Dayflow';

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      {/* Sidebar for Desktop */}
      <aside className="w-72 bg-[#111827] flex flex-col hidden md:flex shrink-0">
        <div className="p-8 flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2eb09c] rounded-xl flex items-center justify-center text-white text-xl font-bold">D</div>
            <span className="text-xl font-bold text-white tracking-tight">Dayflow</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-5 py-3.5 rounded-2xl transition-all ${
                activeTab === item.id
                  ? 'bg-[#1f2937] text-[#2eb09c] font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-[#1f2937]/50'
              }`}
            >
              <span className="text-lg opacity-80">{item.icon}</span>
              <span className="text-[14px]">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-[#1f2937]/60 p-4 rounded-2xl flex items-center gap-4 mb-4 border border-white/5">
            <div className="w-10 h-10 rounded-full bg-[#1e3a3a] flex items-center justify-center text-[#2eb09c] font-bold text-sm shadow-inner">
              {getInitials(user.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user.name}</p>
              <p className="text-[11px] text-gray-500 font-medium truncate capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-2 py-2 text-[#ef4444] hover:text-[#f87171] font-bold text-sm transition-all group"
          >
            <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 md:px-10 shrink-0">
          <div className="flex items-center gap-4">
             {/* Mobile Menu Toggle */}
             <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-lg"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
               </svg>
             </button>
             <h2 className="text-lg font-bold text-gray-800">{activeLabel}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 pr-4 border-r border-gray-100">
              <p className="text-sm font-semibold text-gray-700">{user.name}</p>
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold">
                {getInitials(user.name)}
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
            >
              <span>Logout</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
            <aside className="absolute left-0 top-0 bottom-0 w-64 bg-[#111827] p-6 animate-in slide-in-from-left duration-300">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#2eb09c] rounded-lg flex items-center justify-center text-white text-sm font-bold">D</div>
                    <span className="text-lg font-bold text-white tracking-tight">Dayflow</span>
                  </div>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400">✕</button>
               </div>
               <nav className="space-y-1">
                 {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === item.id ? 'bg-[#1f2937] text-[#2eb09c] font-bold' : 'text-gray-400'
                      }`}
                    >
                      <span>{item.icon}</span>
                      <span className="text-sm">{item.label}</span>
                    </button>
                  ))}
               </nav>
               <div className="absolute bottom-6 left-6 right-6">
                 <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-500 bg-red-500/10 rounded-xl font-bold text-sm transition-all"
                  >
                    <span>🚪</span>
                    Sign Out
                  </button>
               </div>
            </aside>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;

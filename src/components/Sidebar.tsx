import React from 'react';
import { LayoutGrid, BarChart3, Settings as SettingsIcon, Moon, Sun, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuthStore } from '../store/useAuthStore';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDark: boolean;
  toggleDark: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isDark, toggleDark }) => {
  const { signOut } = useAuthStore();
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-white dark:bg-dark-card border-r-4 border-neo-text dark:border-white p-6 z-40">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-primary neo-border-2 flex items-center justify-center font-black text-2xl">
            H
          </div>
          <h1 className="text-2xl">HabitUp</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center gap-4 p-4 font-black uppercase tracking-tight transition-all neo-border-3",
                activeTab === item.id
                  ? "bg-primary shadow-neo-sm translate-x-[-2px] translate-y-[-2px]"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <item.icon size={24} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <button
            onClick={toggleDark}
            className="flex items-center gap-4 p-4 font-black uppercase tracking-tight neo-border-3 hover:bg-warning transition-all"
          >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-4 p-4 font-black uppercase tracking-tight neo-border-3 hover:bg-danger hover:text-white transition-all"
          >
            <LogOut size={24} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-card border-t-4 border-neo-text dark:border-white flex justify-around p-4 z-40">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "p-3 neo-border-2",
              activeTab === item.id ? "bg-primary shadow-neo-sm" : ""
            )}
          >
            <item.icon size={24} />
          </button>
        ))}
        <button
          onClick={toggleDark}
          className="p-3 neo-border-2"
        >
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </nav>
    </>
  );
};

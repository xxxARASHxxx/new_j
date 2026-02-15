import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Analytics } from './pages/Analytics';
import { Auth } from './pages/Auth';
import { MilestoneModal } from './components/MilestoneModal';
import { useHabitStore } from './store/useHabitStore';
import { useAuthStore } from './store/useAuthStore';

import { Card } from './components/Card';
import { Button } from './components/Button';
import { Download, Bell, User, Shield } from 'lucide-react';

const Settings = () => {
  const { habits, completions } = useHabitStore();
  const { user } = useAuthStore();

  const exportData = () => {
    const data = {
      habits,
      completions
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'habit-tracker-data.json';
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl mb-12">Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center gap-4 mb-6">
            <User size={24} />
            <h2 className="text-2xl">Profile</h2>
          </div>
          <p className="mb-4 opacity-60 font-bold uppercase text-sm">Logged in as:</p>
          <div className="neo-border-3 p-4 bg-primary/10 mb-4">
            <p className="font-black">{user?.user_metadata?.full_name || 'Legend'}</p>
            <p className="text-xs">{user?.email}</p>
          </div>
          <Button variant="outline" fullWidth>Edit Profile</Button>
        </Card>

        <Card>
          <div className="flex items-center gap-4 mb-6">
            <Bell size={24} />
            <h2 className="text-2xl">Notifications</h2>
          </div>
          <div className="flex justify-between items-center p-4 neo-border-2 mb-4">
            <span className="font-black uppercase text-sm">Daily Reminders</span>
            <div className="w-12 h-6 bg-success neo-border-2" />
          </div>
          <div className="flex justify-between items-center p-4 neo-border-2">
            <span className="font-black uppercase text-sm">Streak Alerts</span>
            <div className="w-12 h-6 bg-gray-300 neo-border-2" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4 mb-6">
            <Download size={24} />
            <h2 className="text-2xl">Data Management</h2>
          </div>
          <p className="mb-6 opacity-60">Export your habits and completion history as a JSON file.</p>
          <Button onClick={exportData} variant="purple" fullWidth>
            <Download size={20} /> Export Data
          </Button>
        </Card>

        <Card>
          <div className="flex items-center gap-4 mb-6">
            <Shield size={24} />
            <h2 className="text-2xl">Account</h2>
          </div>
          <Button variant="danger" fullWidth>Delete Account</Button>
        </Card>
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, initialize, isLoading: authLoading } = useAuthStore();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleDark = () => setIsDark(!isDark);
  const { lastMilestoneReached, fetchHabits } = useHabitStore();
  const [showMilestone, setShowMilestone] = useState(false);

  useEffect(() => {
    if (user) {
      fetchHabits();
    }
  }, [user, fetchHabits]);

  useEffect(() => {
    if (lastMilestoneReached) {
      setShowMilestone(true);
    }
  }, [lastMilestoneReached]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neo-bg dark:bg-dark-bg">
        <div className="w-16 h-16 border-4 border-neo-text border-t-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-neo-bg dark:bg-dark-bg transition-colors">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDark={isDark}
        toggleDark={toggleDark}
      />

      <main className="lg:pl-64 pb-24 lg:pb-0">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'settings' && <Settings />}
      </main>

      {lastMilestoneReached && (
        <MilestoneModal
          isOpen={showMilestone}
          onClose={() => setShowMilestone(false)}
          streakCount={lastMilestoneReached.count}
          habitName={lastMilestoneReached.habitName}
        />
      )}
    </div>
  );
}

export default App;

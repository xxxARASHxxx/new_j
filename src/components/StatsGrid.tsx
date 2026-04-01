import React from 'react';
import { Card } from './Card';
import { TrendingUp, CheckCircle, Activity } from 'lucide-react';
import { useHabitStore } from '../store/useHabitStore';
import { subDays, format } from 'date-fns';

export const StatsGrid: React.FC = () => {
  const { habits, completions } = useHabitStore();

  // Success rate last 30 days
  const last30Days = Array.from({ length: 30 }, (_, i) =>
    format(subDays(new Date(), i), 'yyyy-MM-dd')
  );

  const totalExpected = habits.length * 30;
  const actualCompletions = completions.filter(c => last30Days.includes(c.date)).length;
  const successRate = totalExpected > 0 ? Math.round((actualCompletions / totalExpected) * 100) : 0;

  const stats = [
    {
      label: 'Success Rate',
      value: `${successRate}%`,
      icon: TrendingUp,
      color: 'bg-primary',
      trend: '+5% from last month',
    },
    {
      label: 'Active Habits',
      value: habits.length,
      icon: Activity,
      color: 'bg-purple',
      trend: 'Keep it up!',
    },
    {
      label: 'Total Done',
      value: completions.length,
      icon: CheckCircle,
      color: 'bg-success',
      trend: 'All-time completions',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat) => (
        <Card key={stat.label} className="flex items-center gap-6">
          <div className={`${stat.color} p-4 neo-border-3`}>
            <stat.icon size={32} />
          </div>
          <div>
            <p className="text-xs font-black uppercase opacity-60">{stat.label}</p>
            <h3 className="text-3xl">{stat.value}</h3>
            <p className="text-[10px] font-black uppercase text-gray-500 mt-1">{stat.trend}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

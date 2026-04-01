import React from 'react';
import { Card } from '../components/Card';
import { useHabitStore } from '../store/useHabitStore';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { format, subDays, parseISO } from 'date-fns';
import { Badge } from '../components/Badge';

export const Analytics: React.FC = () => {
  const { habits, completions } = useHabitStore();

  // Weekly Activity Data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const count = completions.filter(c => c.date === dateStr).length;
    return {
      name: format(date, 'EEE'),
      count,
    };
  });

  // Category Breakdown Data
  const categoryData = habits.reduce((acc: any[], habit) => {
    const existing = acc.find(item => item.name === habit.category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: habit.category, value: 1 });
    }
    return acc;
  }, []);

  const COLORS = ['#00D9FF', '#00FF94', '#FFB800', '#FF6B6B', '#9D4EDD', '#FF6D00'];

  // Completion Rate over time (last 14 days)
  const completionHistory = Array.from({ length: 14 }, (_, i) => {
    const date = subDays(new Date(), 13 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const count = completions.filter(c => c.date === dateStr).length;
    const rate = habits.length > 0 ? (count / habits.length) * 100 : 0;
    return {
      date: format(date, 'MMM dd'),
      rate: Math.round(rate),
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl mb-12">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Activity Chart */}
        <Card>
          <h2 className="text-2xl mb-6">Weekly Activity</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tickLine={false}
                  tick={{ fontWeight: 'bold' }}
                />
                <YAxis
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tickLine={false}
                  tick={{ fontWeight: 'bold' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFF',
                    border: '3px solid #1A1A1A',
                    borderRadius: '0px',
                    boxShadow: '4px 4px 0px 0px #1A1A1A'
                  }}
                />
                <Bar dataKey="count" fill="#00D9FF" stroke="#1A1A1A" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Completion Rate Chart */}
        <Card>
          <h2 className="text-2xl mb-6">Success Rate %</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={completionHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tickLine={false}
                  tick={{ fontWeight: 'bold' }}
                />
                <YAxis
                  axisLine={{ stroke: '#1A1A1A', strokeWidth: 2 }}
                  tickLine={false}
                  tick={{ fontWeight: 'bold' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFF',
                    border: '3px solid #1A1A1A',
                    borderRadius: '0px',
                    boxShadow: '4px 4px 0px 0px #1A1A1A'
                  }}
                />
                <Line
                  type="stepAfter"
                  dataKey="rate"
                  stroke="#9D4EDD"
                  strokeWidth={4}
                  dot={{ r: 6, fill: '#9D4EDD', stroke: '#1A1A1A', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category Breakdown */}
        <Card className="lg:col-span-1">
          <h2 className="text-2xl mb-6">Categories</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="#1A1A1A"
                  strokeWidth={2}
                >
                  {categoryData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {categoryData.map((cat, i) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="w-3 h-3 neo-border-1" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs font-black uppercase">{cat.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent History Table */}
        <Card className="lg:col-span-2">
          <h2 className="text-2xl mb-6">Recent History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-4 border-neo-text dark:border-white">
                  <th className="pb-4 font-black uppercase tracking-tight">Date</th>
                  <th className="pb-4 font-black uppercase tracking-tight">Habit</th>
                  <th className="pb-4 font-black uppercase tracking-tight">Status</th>
                </tr>
              </thead>
              <tbody>
                {completions.slice(0, 10).sort((a,b) => b.date.localeCompare(a.date)).map((c) => {
                  const habit = habits.find(h => h.id === c.habit_id);
                  return (
                    <tr key={c.id} className="border-b-2 border-gray-100 dark:border-gray-800">
                      <td className="py-4 font-bold">{format(parseISO(c.date), 'MMM dd, yyyy')}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <span>{habit?.icon}</span>
                          <span className="font-bold">{habit?.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <Badge variant="success">Completed</Badge>
                      </td>
                    </tr>
                  );
                })}
                {completions.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-8 text-center opacity-50 font-bold">No history yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

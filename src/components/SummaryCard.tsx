import React from 'react';
import { format } from 'date-fns';
import { Card } from './Card';
import { Flame, Target } from 'lucide-react';
import { useHabitStore } from '../store/useHabitStore';

export const SummaryCard: React.FC = () => {
  const { habits, completions, streaks } = useHabitStore();
  const today = format(new Date(), 'yyyy-MM-dd');

  const todayCompletions = completions.filter(c => c.date === today);
  const totalHabits = habits.length;
  const completedCount = new Set(todayCompletions.map(c => c.habit_id)).size;
  const completionRate = totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  const totalStreaks = Object.values(streaks).reduce((acc, s) => acc + s.current_streak, 0);

  return (
    <Card variant="primary" className="mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-xl opacity-80 mb-1">{format(new Date(), 'EEEE, MMMM do')}</h2>
          <h1 className="text-4xl md:text-6xl">Stay Strong!</h1>
          <p className="text-xl font-black mt-2">
            {completedCount} OF {totalHabits} HABITS COMPLETED TODAY
          </p>
        </div>

        <div className="flex gap-4 md:gap-8">
          <div className="flex flex-col items-center p-4 bg-white/20 neo-border-2">
            <Flame size={32} className="mb-2 text-orange fill-orange" />
            <span className="text-3xl font-black">{totalStreaks}</span>
            <span className="text-xs font-black uppercase">Total Streaks</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-white/20 neo-border-2">
            <Target size={32} className="mb-2 text-neo-text" />
            <span className="text-3xl font-black">{completionRate}%</span>
            <span className="text-xs font-black uppercase">Daily Goal</span>
          </div>
        </div>
      </div>

      <div className="mt-8 h-4 w-full bg-white/30 neo-border-2 overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-500"
          style={{ width: `${completionRate}%` }}
        />
      </div>
    </Card>
  );
};

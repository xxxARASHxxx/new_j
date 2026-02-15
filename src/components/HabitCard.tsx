import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Check, Undo, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import type { Habit, Streak } from '../types';
import { Card } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';
import { cn } from '../lib/utils';
import { useHabitStore } from '../store/useHabitStore';
import confetti from 'canvas-confetti';

interface HabitCardProps {
  habit: Habit;
  streak: Streak;
  progress: number;
  onEdit: (habit: Habit) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, streak, progress, onEdit }) => {
  const { addCompletion, removeCompletion, deleteHabit } = useHabitStore();
  const isCompletedToday = progress >= habit.goal_count;

  const handleAdd = () => {
    if (progress + 1 === habit.goal_count) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: [habit.color || '#00D9FF', '#00FF94', '#FFB800']
      });
    }
    addCompletion(habit.id);
  };

  const handleRemove = () => {
    removeCompletion(habit.id);
  };

  return (
    <Card className={cn(
      "relative group transition-all",
      isCompletedToday && "bg-success/10 border-success/50"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="text-4xl">{habit.icon}</div>
          <div>
            <h3 className={cn("text-xl mb-1", isCompletedToday && "line-through opacity-50")}>
              {habit.name}
            </h3>
            <Badge variant={habit.category.toLowerCase() as any}>{habit.category}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="flex items-center gap-1 font-black text-xl text-orange">
              <Flame size={20} fill="currentColor" />
              {streak?.current_streak || 0}
            </div>
          </div>
          <div className="relative group/menu">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-none neo-border-2">
              <MoreVertical size={16} />
            </button>
            <div className="absolute right-0 top-full mt-2 hidden group-hover/menu:block z-10 w-48 bg-white dark:bg-dark-card neo-border-3 neo-shadow">
              <button
                onClick={() => onEdit(habit)}
                className="w-full text-left px-4 py-2 hover:bg-primary flex items-center gap-2 font-black uppercase text-sm"
              >
                <Edit2 size={14} /> Edit
              </button>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="w-full text-left px-4 py-2 hover:bg-danger flex items-center gap-2 font-black uppercase text-sm text-danger hover:text-white"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-xs font-black uppercase mb-1">
          <span>Daily Progress</span>
          <span>{progress} / {habit.goal_count}</span>
        </div>
        <div className="h-3 w-full bg-gray-200 dark:bg-gray-800 neo-border-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((progress / habit.goal_count) * 100, 100)}%` }}
            className="h-full bg-primary"
            style={{ backgroundColor: habit.color }}
          />
        </div>
      </div>

      <div className="flex gap-2">
        {progress > 0 && (
          <Button
            variant="outline"
            className="px-4"
            onClick={handleRemove}
          >
            <Undo size={20} />
          </Button>
        )}
        <Button
          fullWidth
          variant={isCompletedToday ? "outline" : "success"}
          onClick={handleAdd}
          disabled={isCompletedToday && habit.goal_count > 1}
        >
          {isCompletedToday ? (
            <>
              <Check size={20} /> Done
            </>
          ) : (
            <>
              {habit.goal_count > 1 ? `Add (${progress}/${habit.goal_count})` : 'Complete'}
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

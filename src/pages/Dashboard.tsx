import React, { useState } from 'react';
import { SummaryCard } from '../components/SummaryCard';
import { StatsGrid } from '../components/StatsGrid';
import { HabitCard } from '../components/HabitCard';
import { Button } from '../components/Button';
import { Plus } from 'lucide-react';
import { useHabitStore } from '../store/useHabitStore';
import { AddEditHabitModal } from '../components/AddEditHabitModal';
import type { Habit } from '../types';
import { format } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { habits, streaks, getHabitProgress } = useHabitStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState<Habit | null>(null);

  const handleEdit = (habit: Habit) => {
    setHabitToEdit(habit);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setHabitToEdit(null);
  };

  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-4xl">Dashboard</h1>
        <Button onClick={() => setIsModalOpen(true)} className="hidden md:flex">
          <Plus size={20} /> New Habit
        </Button>
      </header>

      <SummaryCard />
      <StatsGrid />

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl">Your Habits</h2>
        <div className="flex gap-2">
          {/* Filters could go here */}
        </div>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-dark-card neo-border-4 neo-shadow">
          <h3 className="text-3xl mb-4">No habits yet!</h3>
          <p className="text-xl mb-8 opacity-60">Start your journey by adding your first habit.</p>
          <Button onClick={() => setIsModalOpen(true)} size="lg">
            <Plus size={24} /> Add First Habit
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              streak={streaks[habit.id]}
              progress={getHabitProgress(habit.id, today)}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      <AddEditHabitModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        habitToEdit={habitToEdit}
      />

      {/* Mobile Add Button */}
      <div className="fixed bottom-24 right-6 md:hidden z-40">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-16 h-16 bg-primary neo-border-4 neo-shadow flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <Plus size={32} />
        </button>
      </div>
    </div>
  );
};

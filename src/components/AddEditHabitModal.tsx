import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input, Select } from './Input';
import { Button } from './Button';
import { useHabitStore } from '../store/useHabitStore';
import type { Category, Frequency, Habit } from '../types';

interface AddEditHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  habitToEdit?: Habit | null;
}

const CATEGORIES: Category[] = ['Health', 'Fitness', 'Study', 'Work', 'Mindfulness', 'Social', 'Other'];
const COLORS = [
  { name: 'Electric Blue', value: '#00D9FF' },
  { name: 'Neon Green', value: '#00FF94' },
  { name: 'Golden Yellow', value: '#FFB800' },
  { name: 'Coral Red', value: '#FF6B6B' },
  { name: 'Vibrant Purple', value: '#9D4EDD' },
  { name: 'Bright Orange', value: '#FF6D00' },
];

export const AddEditHabitModal: React.FC<AddEditHabitModalProps> = ({ isOpen, onClose, habitToEdit }) => {
  const { addHabit, updateHabit } = useHabitStore();

  const [name, setName] = useState('');
  const [icon, setIcon] = useState('🔥');
  const [category, setCategory] = useState<Category>('Health');
  const [color, setColor] = useState(COLORS[0].value);
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [goalCount, setGoalCount] = useState(1);

  useEffect(() => {
    if (habitToEdit) {
      setName(habitToEdit.name);
      setIcon(habitToEdit.icon);
      setCategory(habitToEdit.category);
      setColor(habitToEdit.color);
      setFrequency(habitToEdit.frequency);
      setGoalCount(habitToEdit.goal_count);
    } else {
      setName('');
      setIcon('🔥');
      setCategory('Health');
      setColor(COLORS[0].value);
      setFrequency('daily');
      setGoalCount(1);
    }
  }, [habitToEdit, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const habitData = {
      name,
      icon,
      category,
      color,
      frequency,
      goal_count: goalCount,
      weekly_days: [],
    };

    if (habitToEdit) {
      updateHabit(habitToEdit.id, habitData);
    } else {
      addHabit(habitData);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={habitToEdit ? "Edit Habit" : "New Habit"}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Input
          label="Habit Name"
          placeholder="e.g. Drink Water"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Emoji Icon"
            placeholder="🔥"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            required
          />
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            options={CATEGORIES.map(c => ({ value: c, label: c }))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as Frequency)}
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
            ]}
          />
          <Input
            label="Goal (times)"
            type="number"
            min="1"
            value={goalCount}
            onChange={(e) => setGoalCount(parseInt(e.target.value))}
            required
          />
        </div>

        <div>
          <label className="font-black uppercase tracking-tight text-sm mb-2 block">Theme Color</label>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setColor(c.value)}
                className={`w-10 h-10 neo-border-2 transition-transform ${color === c.value ? 'scale-110 -translate-y-1 neo-shadow-sm' : ''}`}
                style={{ backgroundColor: c.value }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <Button type="button" variant="outline" fullWidth onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" fullWidth>{habitToEdit ? "Save Changes" : "Create Habit"}</Button>
        </div>
      </form>
    </Modal>
  );
};

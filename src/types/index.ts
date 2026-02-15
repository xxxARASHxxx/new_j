export type Category = 'Health' | 'Fitness' | 'Study' | 'Work' | 'Mindfulness' | 'Social' | 'Other';
export type Frequency = 'daily' | 'weekly';

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  category: Category;
  color: string;
  frequency: Frequency;
  goal_count: number;
  weekly_days: number[]; // 0-6 for Sun-Sat
  created_at: string;
  is_archived: boolean;
}

export interface Completion {
  id: string;
  habit_id: string;
  user_id: string;
  completed_at: string;
  date: string; // YYYY-MM-DD
}

export interface Streak {
  habit_id: string;
  current_streak: number;
  best_streak: number;
  last_completed: string | null;
  updated_at: string;
}

export interface HabitWithStats extends Habit {
  streak: Streak;
  completions: Completion[];
  today_progress: number;
}

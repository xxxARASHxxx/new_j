import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { Habit, Completion, Streak } from '../types';
import { format, subDays, startOfDay } from 'date-fns';

interface HabitState {
  habits: Habit[];
  completions: Completion[];
  streaks: Record<string, Streak>;
  isLoading: boolean;
  error: string | null;
  lastMilestoneReached: { count: number; habitName: string } | null;

  // Actions
  fetchHabits: () => Promise<void>;
  addHabit: (habit: Omit<Habit, 'id' | 'created_at' | 'user_id' | 'is_archived'>) => Promise<void>;
  updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  addCompletion: (habitId: string, date?: string) => Promise<void>;
  removeCompletion: (habitId: string, date?: string) => Promise<void>;

  // Helpers
  getHabitProgress: (habitId: string, date: string) => number;
  calculateStreaks: (habitId: string) => Promise<void>;
}

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],
  completions: [],
  streaks: {},
  isLoading: false,
  error: null,
  lastMilestoneReached: null,

  fetchHabits: async () => {
    set({ isLoading: true });
    const { data: habits, error: hError } = await supabase.from('habits').select('*');
    const { data: completions, error: cError } = await supabase.from('completions').select('*');
    const { data: streaks, error: sError } = await supabase.from('streaks').select('*');

    if (hError || cError || sError) {
      set({ error: 'Failed to fetch data', isLoading: false });
      return;
    }

    const streaksMap = (streaks || []).reduce((acc, s) => {
      acc[s.habit_id] = s;
      return acc;
    }, {} as Record<string, Streak>);

    set({ habits: habits || [], completions: completions || [], streaks: streaksMap, isLoading: false });
  },

  addHabit: async (habitData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase.from('habits').insert([{
      ...habitData,
      user_id: user.id,
    }]).select().single();

    if (error) {
      set({ error: error.message });
      return;
    }

    const initialStreak = {
      habit_id: data.id,
      current_streak: 0,
      best_streak: 0,
      last_completed: null,
      updated_at: new Date().toISOString(),
    };

    await supabase.from('streaks').insert([initialStreak]);

    set((state) => ({
      habits: [...state.habits, data],
      streaks: { ...state.streaks, [data.id]: initialStreak },
    }));
  },

  updateHabit: async (id, updates) => {
    const { error } = await supabase.from('habits').update(updates).eq('id', id);
    if (error) {
      set({ error: error.message });
      return;
    }
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? { ...h, ...updates } : h)),
    }));
  },

  deleteHabit: async (id) => {
    const { error } = await supabase.from('habits').delete().eq('id', id);
    if (error) {
      set({ error: error.message });
      return;
    }
    set((state) => {
      const newStreaks = { ...state.streaks };
      delete newStreaks[id];
      return {
        habits: state.habits.filter((h) => h.id !== id),
        completions: state.completions.filter((c) => c.habit_id !== id),
        streaks: newStreaks,
      };
    });
  },

  addCompletion: async (habitId, dateStr = format(new Date(), 'yyyy-MM-dd')) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase.from('completions').insert([{
      habit_id: habitId,
      user_id: user.id,
      date: dateStr,
    }]).select().single();

    if (error) {
      set({ error: error.message });
      return;
    }

    set((state) => ({
      completions: [...state.completions, data],
    }));
    await get().calculateStreaks(habitId);
  },

  removeCompletion: async (habitId, dateStr = format(new Date(), 'yyyy-MM-dd')) => {
    const completionsForDay = get().completions
      .filter((c) => c.habit_id === habitId && c.date === dateStr)
      .sort((a, b) => b.completed_at.localeCompare(a.completed_at));

    if (completionsForDay.length === 0) return;

    const idToRemove = completionsForDay[0].id;
    const { error } = await supabase.from('completions').delete().eq('id', idToRemove);

    if (error) {
      set({ error: error.message });
      return;
    }

    set((state) => ({
      completions: state.completions.filter((c) => c.id !== idToRemove),
    }));
    await get().calculateStreaks(habitId);
  },

  getHabitProgress: (habitId, date) => {
    const { completions } = get();
    return completions.filter((c) => c.habit_id === habitId && c.date === date).length;
  },

  calculateStreaks: async (habitId) => {
        const { completions, streaks } = get();
        const habitCompletions = completions
          .filter((c) => c.habit_id === habitId)
          .sort((a, b) => b.date.localeCompare(a.date));

        if (habitCompletions.length === 0) {
          set((state) => ({
            streaks: {
              ...state.streaks,
              [habitId]: {
                habit_id: habitId,
                current_streak: 0,
                best_streak: state.streaks[habitId]?.best_streak || 0,
                last_completed: null,
                updated_at: new Date().toISOString(),
              },
            },
          }));
          return;
        }

        let currentStreak = 0;
        let bestStreak = streaks[habitId]?.best_streak || 0;
        const today = startOfDay(new Date());

        const habit = get().habits.find(h => h.id === habitId);
        if (!habit) return;

        // Group completions by date and check if goal was met
        const completionsByDate = completions
          .filter(c => c.habit_id === habitId)
          .reduce((acc: Record<string, number>, c) => {
            acc[c.date] = (acc[c.date] || 0) + 1;
            return acc;
          }, {});

        const todayStr = format(today, 'yyyy-MM-dd');
        const yesterdayStr = format(subDays(today, 1), 'yyyy-MM-dd');

        // A streak is active if the goal was met yesterday OR if the goal is already met today
        const metToday = (completionsByDate[todayStr] || 0) >= habit.goal_count;
        const metYesterday = (completionsByDate[yesterdayStr] || 0) >= habit.goal_count;

        if (metToday || metYesterday) {
          let checkDate = metToday ? today : subDays(today, 1);
          let checkDateStr = format(checkDate, 'yyyy-MM-dd');

          while ((completionsByDate[checkDateStr] || 0) >= habit.goal_count) {
            currentStreak++;
            checkDate = subDays(checkDate, 1);
            checkDateStr = format(checkDate, 'yyyy-MM-dd');
          }
        }

        if (currentStreak > bestStreak) {
          bestStreak = currentStreak;
        }

        // Check for milestones (7, 30, 100, etc.)
        const isMilestone = [7, 30, 100, 365].includes(currentStreak);

        const streakData = {
          habit_id: habitId,
          current_streak: currentStreak,
          best_streak: bestStreak,
          last_completed: habitCompletions[0]?.date || null,
          updated_at: new Date().toISOString(),
        };

        await supabase.from('streaks').upsert([streakData]);

        set((state) => ({
          lastMilestoneReached: isMilestone ? { count: currentStreak, habitName: habit?.name || '' } : state.lastMilestoneReached,
          streaks: {
            ...state.streaks,
            [habitId]: streakData,
          },
        }));
      },
}));

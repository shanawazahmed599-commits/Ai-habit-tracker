import { create } from 'zustand';

export interface Habit {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  streak: number;
  targetCount: number;
  completedCount: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  priority: 'low' | 'medium' | 'high';
}

interface HabitState {
  habits: Habit[];
  loading: boolean;
  addHabit: (habit: Habit) => void;
  toggleHabit: (id: string) => void;
  setHabits: (habits: Habit[]) => void;
}

export const useHabitStore = create<HabitState>((set) => ({
  habits: [
    {
      id: '1',
      name: 'Morning Workout',
      description: '30 mins of cardio and weights',
      category: 'Fitness',
      icon: '🏋️',
      color: '#3b82f6',
      streak: 12,
      targetCount: 1,
      completedCount: 1,
      frequency: 'daily',
      priority: 'high',
    },
    {
      id: '2',
      name: 'Read 20 Pages',
      description: 'Daily reading goal',
      category: 'Education',
      icon: '📚',
      color: '#a855f7',
      streak: 5,
      targetCount: 1,
      completedCount: 0,
      frequency: 'daily',
      priority: 'medium',
    },
    {
      id: '3',
      name: 'Drink Water',
      description: '8 glasses a day',
      category: 'Health',
      icon: '💧',
      color: '#06b6d4',
      streak: 21,
      targetCount: 8,
      completedCount: 5,
      frequency: 'daily',
      priority: 'medium',
    }
  ],
  loading: false,
  addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
  toggleHabit: (id) => set((state) => ({
    habits: state.habits.map((h) => 
      h.id === id ? { ...h, completedCount: h.completedCount >= h.targetCount ? 0 : h.completedCount + 1 } : h
    )
  })),
  setHabits: (habits) => set({ habits }),
}));

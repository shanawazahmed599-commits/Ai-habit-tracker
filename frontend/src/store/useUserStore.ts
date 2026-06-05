import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  level: number;
  coins: number;
  dailyLifeScore: number;
}

interface UserState {
  user: User | null;
  loading: boolean;
  setUser: (user: User) => void;
  addXP: (amount: number) => void;
  updateLifeScore: (score: number) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: 'demo-1',
    name: 'HabitX User',
    email: 'demo@habitx.ai',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    xp: 1250,
    level: 4,
    coins: 450,
    dailyLifeScore: 82,
  },
  loading: false,
  setUser: (user) => set({ user }),
  addXP: (amount) => set((state) => {
    if (!state.user) return state;
    const newXP = state.user.xp + amount;
    const newLevel = Math.floor(Math.sqrt(newXP / 100)) + 1;
    return {
      user: {
        ...state.user,
        xp: newXP,
        level: newLevel,
      }
    };
  }),
  updateLifeScore: (score) => set((state) => ({
    user: state.user ? { ...state.user, dailyLifeScore: score } : null
  })),
}));

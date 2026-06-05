"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Calendar, 
  Flame, 
  CheckCircle2,
  Trash2,
  Edit3,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useHabitStore, Habit } from '@/store/useHabitStore';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const weekDays = [
  { day: 'Sun', date: 27 },
  { day: 'Mon', date: 28 },
  { day: 'Tue', date: 29 },
  { day: 'Wed', date: 30, active: true },
  { day: 'Thu', date: 1 },
  { day: 'Fri', date: 2 },
  { day: 'Sat', date: 3 },
];

const categories = ['All', 'Health', 'Study', 'Work', 'Home', 'Art', 'Other'];

export default function HabitsPage() {
  const { habits, toggleHabit } = useHabitStore();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredHabits = habits.filter(h => {
    if (filter !== 'all' && h.category.toLowerCase() !== filter.toLowerCase()) return false;
    if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleToggle = (id: string, name: string) => {
    toggleHabit(id);
    toast.success(`Progress updated for ${name}!`);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      {/* Today Section & Calendar Strip */}
      <section className="glass-card p-8 rounded-[3rem] border-primary/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
             <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black rounded-full uppercase tracking-widest">Today</span>
                <span className="text-xs text-foreground/40 font-bold">Wednesday, May 30</span>
             </div>
             <h2 className="text-4xl font-black">Habits & Tasks</h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} className="w-8 h-8 rounded-full border-2 border-[#0f0f14]" />
                ))}
             </div>
             <span className="text-xs font-bold text-foreground/40">+12 friends active</span>
          </div>
        </div>

        <div className="flex justify-between items-center gap-2 overflow-x-auto pb-4 custom-scrollbar">
           {weekDays.map((d) => (
             <div key={d.date} className={cn(
               "flex flex-col items-center gap-2 p-4 min-w-[80px] rounded-2xl transition-all cursor-pointer",
               d.active ? "bg-primary text-white shadow-lg shadow-primary/20 scale-110" : "hover:bg-white/5 text-foreground/40"
             )}>
                <span className="text-[10px] font-black uppercase tracking-tighter">{d.day}</span>
                <span className="text-xl font-black">{d.date}</span>
             </div>
           ))}
        </div>
      </section>

      {/* Categories & Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat.toLowerCase())}
              className={cn(
                "px-6 py-3 rounded-2xl border transition-all whitespace-nowrap font-bold text-sm",
                filter === cat.toLowerCase() 
                  ? "bg-foreground text-background border-foreground" 
                  : "bg-white/5 border-glass-border text-foreground/40 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex gap-4 w-full md:w-auto">
            <div className="flex-1 md:w-64 glass-card rounded-2xl px-4 py-2 flex items-center gap-3 border-glass-border bg-white/5">
                <Search className="w-4 h-4 text-foreground/20" />
                <input 
                    type="text" 
                    placeholder="Quick search..." 
                    className="bg-transparent border-none focus:outline-none text-xs w-full py-1"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <button className="p-3 bg-primary text-white rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                <Plus className="w-6 h-6" />
            </button>
        </div>
      </div>

      {/* Habits Grid with Heatmaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredHabits.map((habit) => (
            <motion.div
              layout
              key={habit.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-[2.5rem] p-8 relative group overflow-hidden border-glass-border hover:border-primary/20 transition-all"
            >
              <div className="flex items-start justify-between relative z-10 mb-8">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-inner bg-white/5 group-hover:scale-110 transition-transform">
                    {habit.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{habit.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-foreground/40 uppercase tracking-widest font-black">{habit.category}</span>
                        <div className="w-1 h-1 rounded-full bg-foreground/20" />
                        <span className="text-[10px] text-primary font-black uppercase tracking-widest">Daily • 08:00 AM</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleToggle(habit.id, habit.name)}
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    habit.completedCount >= habit.targetCount 
                      ? "bg-green-500 text-white shadow-lg shadow-green-500/20" 
                      : "bg-white/5 text-foreground/20 hover:text-primary hover:bg-primary/10 border border-glass-border"
                  )}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>

              {/* Individual Heatmap Container */}
              <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-foreground/30">
                      <span>Activity Heatmap</span>
                      <span className="text-primary">{habit.streak} day streak</span>
                  </div>
                  <div className="flex gap-1 overflow-x-auto pb-2 no-scrollbar">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-4 h-4 rounded-sm shrink-0 transition-all hover:scale-125",
                          Math.random() > 0.3 ? "bg-primary/40" : "bg-white/5"
                        )} 
                        title={`Day ${i+1}`}
                      />
                    ))}
                  </div>
              </div>

              <div className="mt-8 pt-8 border-t border-glass-border flex items-center justify-between">
                  <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-black text-foreground/20">Target</span>
                          <span className="text-sm font-bold">{habit.completedCount}/{habit.targetCount} {habit.unit || 'units'}</span>
                      </div>
                      <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-black text-foreground/20">Consistency</span>
                          <span className="text-sm font-bold text-green-500">82%</span>
                      </div>
                  </div>
                  <button className="p-2 text-foreground/20 hover:text-foreground transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
              </div>

              {/* Progress Bar Background */}
              <div className="absolute bottom-0 left-0 h-1 bg-primary/20 transition-all" style={{ width: `${(habit.completedCount / habit.targetCount) * 100}%` }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

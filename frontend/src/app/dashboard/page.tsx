"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Target, 
  TrendingUp, 
  Brain, 
  Activity, 
  CheckCircle2,
  Calendar as CalendarIcon,
  Sparkles,
  Plus,
  AlertCircle,
  MoreHorizontal,
  X
} from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { useHabitStore } from '@/store/useHabitStore';
import { cn } from '@/lib/utils';

import confetti from 'canvas-confetti';

export default function DashboardPage() {
  const { user } = useUserStore();
  const { habits } = useHabitStore();

  const completedToday = habits.filter(h => h.completedCount >= h.targetCount).length;
  const completionRate = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const handleToggle = (name: string) => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#f97316', '#22c55e']
    });
    // In a real app, you'd call toggleHabit(id) here
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      {/* Header with Actions */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black flex items-center gap-3">
            Hey {user?.name.split(' ')[0]} <span className="animate-bounce">👋</span>
          </h2>
          <p className="text-foreground/40 font-bold mt-1">Saturday 2 May</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-3 bg-white/5 border border-glass-border hover:bg-white/10 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all">
            <Sparkles className="w-4 h-4 text-primary" />
            Suggest a habit
          </button>
          <button className="px-5 py-3 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New habit
          </button>
        </div>
      </section>

      {/* AI Banners */}
      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative group overflow-hidden glass-card p-6 rounded-[2rem] border-primary/20 bg-gradient-to-r from-primary/10 to-transparent flex items-center gap-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
             <Sparkles className="w-6 h-6" />
          </div>
          <div className="flex-1">
             <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Good morning, {user?.name.split(' ')[0]}</p>
             <p className="text-sm font-bold text-foreground/80 leading-relaxed">
               Good morning! Hope you're feeling ready to crush it today. You've got an amazing 13-day streak on 'Drink 2L of water' and 5 days going strong on your 'Morning run'! Keep that incredible momentum building. Each step you take today is progress. You got this! 🚀
             </p>
          </div>
          <button className="p-2 text-foreground/20 hover:text-foreground transition-colors">
             <X className="w-4 h-4" />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative group overflow-hidden glass-card p-6 rounded-[2rem] border-red-500/20 bg-gradient-to-r from-red-500/10 to-transparent flex items-center gap-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-red-500/20 flex items-center justify-center text-red-500 shrink-0">
             <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
             <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Streak Paused</p>
                <span className="w-1 h-1 rounded-full bg-red-500/30" />
                <p className="text-[10px] font-black uppercase tracking-widest text-red-500/60">Side Project — 1hr</p>
             </div>
             <p className="text-sm font-bold text-foreground/80">You had a great run. Broken streaks are part of the journey — let's get back on track.</p>
             <button className="mt-3 px-4 py-2 bg-primary/20 text-primary text-xs font-black rounded-xl hover:bg-primary/30 transition-all">
                Get back on track
             </button>
          </div>
          <button className="p-2 text-foreground/20 hover:text-foreground transition-colors">
             <X className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricBox title="Total habits" value="8" icon={Activity} />
        <MetricBox title="Active streaks" value="6" icon={Flame} color="text-orange-500" />
        <MetricBox title="Best streak" value="58" icon={TrendingUp} color="text-green-500" />
        <MetricBox title="This week" value="57%" icon={Target} color="text-blue-500" />
      </div>

      {/* Today's Habits Section */}
      <section className="glass-card rounded-[3rem] p-10">
        <div className="flex items-center justify-between mb-10">
          <div>
             <h3 className="text-2xl font-black mb-1">Today's habits</h3>
             <p className="text-xs font-bold text-foreground/30 uppercase tracking-widest">{completedToday} of {habits.length} complete</p>
          </div>
          <div className="relative w-16 h-16">
             <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-white/5" />
                <motion.circle 
                  cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="10" 
                  strokeDasharray="283" 
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset: 283 - (283 * completionRate) / 100 }}
                  className="text-primary" 
                />
             </svg>
             <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black">{completionRate}%</span>
          </div>
        </div>

        <div className="space-y-4">
          {habits.map((habit) => (
            <motion.div 
              key={habit.id}
              className="group flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-glass-border hover:bg-white/10 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner bg-white/5 transition-transform group-hover:scale-110">
                  {habit.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-lg">{habit.name}</h4>
                    <span className="px-2 py-0.5 bg-white/5 text-[10px] font-black uppercase rounded-lg text-foreground/40">{habit.category}</span>
                  </div>
                  <p className="text-sm text-foreground/40 font-medium">Stay hydrated throughout the day.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span className="text-sm font-black text-orange-500">{habit.streak}</span>
                </div>
                <button className="p-2 text-foreground/20 hover:text-foreground transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleToggle(habit.name)}
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    habit.completedCount >= habit.targetCount 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "bg-white/5 border border-glass-border text-foreground/20"
                  )}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

const MetricBox = ({ title, value, icon: Icon, color = "text-foreground" }: any) => (
  <div className="glass-card p-6 rounded-[2rem] border-glass-border">
    <div className="flex items-center gap-3 mb-4">
       <div className={cn("p-2 rounded-xl bg-white/5", color)}>
          <Icon className="w-5 h-5" />
       </div>
       <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">{title}</span>
    </div>
    <h4 className="text-3xl font-black">{value}</h4>
  </div>
);

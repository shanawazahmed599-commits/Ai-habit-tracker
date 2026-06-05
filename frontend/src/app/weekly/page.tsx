"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Flame, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useHabitStore } from '@/store/useHabitStore';

const days = [
  { name: 'Mon', date: 27 },
  { name: 'Tue', date: 28 },
  { name: 'Wed', date: 29 },
  { name: 'Thu', date: 30 },
  { name: 'Fri', date: 1 },
  { name: 'Sat', date: 2 },
  { name: 'Sun', date: 3 },
];

export default function WeeklyPage() {
  const { habits } = useHabitStore();

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black">Weekly Progress</h2>
          <p className="text-foreground/40 font-bold mt-1">April 27 — May 3, 2026</p>
        </div>
        <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-glass-border">
          <button className="p-2 hover:bg-white/10 rounded-xl transition-all"><ChevronLeft className="w-5 h-5" /></button>
          <span className="text-sm font-black uppercase tracking-widest px-4">This Week</span>
          <button className="p-2 hover:bg-white/10 rounded-xl transition-all"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="glass-card p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
         <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
               <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-3">
               <p className="text-sm font-bold leading-relaxed text-foreground/80">
                 Hey there! What a week of amazing effort and progress! You absolutely crushed it with your <span className="text-primary font-black">Drink 2L of water</span> habit, hitting it every single day — that's fantastic dedication! You also nailed your targets for <span className="text-primary font-black">Morning run</span>, <span className="text-primary font-black">Strength training</span>, and <span className="text-primary font-black">No phone after 10pm</span>.
               </p>
               <p className="text-sm text-foreground/40 font-medium italic">
                 It looks like the mindfulness habits were a little trickier... completions suggest those might be the ones feeling a bit more challenging. Pick just one for next week!
               </p>
               <button className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest pt-2 hover:underline">
                  <RotateCcw className="w-3 h-3" />
                  Regenerate Analysis
               </button>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Habit Grid Matrix */}
        <div className="lg:col-span-8 glass-card rounded-[3rem] p-10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-4 border-spacing-x-2">
              <thead>
                <tr>
                  <th className="text-left text-[10px] font-black uppercase tracking-widest text-foreground/20 pb-4">Habit</th>
                  {days.map(d => (
                    <th key={d.date} className="text-center pb-4 min-w-[60px]">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] font-black uppercase tracking-tighter text-foreground/40">{d.name}</span>
                        <span className="text-sm font-black mt-1">{d.date}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {habits.map((habit) => (
                  <tr key={habit.id} className="group">
                    <td className="py-2 pr-8">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl opacity-80 group-hover:scale-125 transition-transform">{habit.icon}</span>
                        <div className="flex flex-col">
                           <span className="text-sm font-bold whitespace-nowrap">{habit.name}</span>
                           <span className="text-[10px] text-foreground/30 font-black uppercase tracking-tighter">{habit.category}</span>
                        </div>
                      </div>
                    </td>
                    {days.map((_, i) => {
                      const isCompleted = Math.random() > 0.3; // Mock data
                      return (
                        <td key={i} className="text-center">
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            className={cn(
                              "w-12 h-12 mx-auto rounded-xl flex items-center justify-center transition-all cursor-pointer",
                              isCompleted 
                                ? "shadow-lg" 
                                : "bg-white/5 border border-glass-border"
                            )}
                            style={{ 
                              backgroundColor: isCompleted ? `${habit.color}20` : 'transparent',
                              borderColor: isCompleted ? habit.color : 'rgba(255,255,255,0.05)',
                              color: isCompleted ? habit.color : 'transparent'
                            }}
                          >
                            {isCompleted && <Check className="w-6 h-6 stroke-[3px]" />}
                          </motion.div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Consistency Side Panel */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card rounded-[3rem] p-8">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black">Consistency</h3>
               <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-foreground/30">Less</span>
                  <div className="flex gap-1">
                     <div className="w-2 h-2 rounded-sm bg-white/5" />
                     <div className="w-2 h-2 rounded-sm bg-primary/20" />
                     <div className="w-2 h-2 rounded-sm bg-primary/40" />
                     <div className="w-2 h-2 rounded-sm bg-primary/60" />
                     <div className="w-2 h-2 rounded-sm bg-primary" />
                  </div>
                  <span className="text-[10px] font-black text-foreground/30">More</span>
               </div>
            </div>
            <p className="text-xs font-bold text-foreground/40 mb-6 uppercase tracking-wider">336 completions in the last 90 days</p>
            <div className="grid grid-cols-10 gap-2">
               {Array.from({ length: 100 }).map((_, i) => (
                 <div 
                   key={i} 
                   className={cn(
                     "aspect-square rounded-sm transition-all hover:scale-150",
                     Math.random() > 0.4 ? "bg-primary/40 hover:bg-primary" : "bg-white/5"
                   )}
                 />
               ))}
            </div>
          </div>

          <div className="glass-card rounded-[3rem] p-8 flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-6">
                <Flame className="w-8 h-8 fill-orange-500" />
             </div>
             <h4 className="text-3xl font-black mb-2">14 Days</h4>
             <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Active Streak</p>
             <div className="w-full h-1 bg-white/5 rounded-full mt-8 overflow-hidden">
                <div className="h-full bg-orange-500 w-3/4" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

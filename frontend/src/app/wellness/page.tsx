"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartPulse, 
  Smile, 
  Meh, 
  Frown, 
  Angry, 
  Laugh,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreVertical,
  MoreHorizontal,
  Clock,
  Tag as TagIcon
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip 
} from 'recharts';
import { cn } from '@/lib/utils';

const moodHistory = [
  { id: 1, mood: 'Good', time: '09:39 PM', tags: ['Outdoors', 'Nature', 'Weather', 'Happiness'], note: 'Feeling Amazing after a Nature Walk', color: 'text-green-500', bg: 'bg-green-500/10' },
  { id: 2, mood: 'Bad', time: '09:40 PM', tags: ['Work', 'Productivity', 'Stress', 'Office'], note: 'A Bit Down - Missed a Deadline', color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 3, mood: 'Neutral', time: '09:41 PM', tags: ['Creativity', 'Health', 'Home', 'Outdoor'], note: 'Quiet evening at home, feeling okay.', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
];

const timelineData = [
  { time: '09:39 PM', value: 80, color: '#22c55e', icon: <Smile className="w-4 h-4" /> },
  { time: '09:40 PM', value: 40, color: '#f97316', icon: <Frown className="w-4 h-4" /> },
  { time: '09:41 PM', value: 60, color: '#eab308', icon: <Meh className="w-4 h-4" /> },
  { time: '09:42 PM', value: 30, color: '#ef4444', icon: <Angry className="w-4 h-4" /> },
];

const weekDays = [
  { day: 'Sun', date: 27 },
  { day: 'Mon', date: 28 },
  { day: 'Tue', date: 29 },
  { day: 'Wed', date: 30, active: true },
  { day: 'Thu', date: 1 },
  { day: 'Fri', date: 2 },
  { day: 'Sat', date: 3 },
];

export default function WellnessPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    { icon: Angry, label: 'Awful', color: 'text-red-500' },
    { icon: Frown, label: 'Bad', color: 'text-orange-500' },
    { icon: Meh, label: 'Neutral', color: 'text-yellow-500' },
    { icon: Smile, label: 'Good', color: 'text-lime-500' },
    { icon: Laugh, label: 'Awesome', color: 'text-green-500' },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      {/* Header & Date Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black">Today's Mood</h2>
          <p className="text-foreground/40 font-bold mt-1">Track today's mood and view trends</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-3 glass-card rounded-2xl hover:bg-white/10 transition-all"><ChevronLeft className="w-5 h-5" /></button>
           <div className="px-6 py-3 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs">Today</div>
           <button className="p-3 glass-card rounded-2xl hover:bg-white/10 transition-all"><ChevronRight className="w-5 h-5" /></button>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Log & Stats */}
        <div className="lg:col-span-4 space-y-8">
           {/* Mood Chart (Vertical Bars) */}
           <div className="glass-card p-8 rounded-[2.5rem]">
              <h3 className="text-xl font-bold mb-8">Mood chart</h3>
              <div className="flex items-end justify-between h-48 gap-4 px-4">
                 {timelineData.map((d, i) => (
                   <div key={i} className="flex-1 flex flex-col items-center gap-4">
                      <div className={cn("p-1 rounded-full", d.color)} style={{ color: d.color }}>
                         {d.icon}
                      </div>
                      <div className="w-full bg-white/5 rounded-full relative overflow-hidden h-32">
                         <motion.div 
                           initial={{ height: 0 }}
                           animate={{ height: `${d.value}%` }}
                           className="absolute bottom-0 w-full rounded-full transition-all"
                           style={{ backgroundColor: d.color }}
                         />
                      </div>
                      <span className="text-[10px] font-black text-foreground/20 whitespace-nowrap">{d.time}</span>
                   </div>
                 ))}
              </div>
           </div>

           {/* Quick Log Widget */}
           <div className="glass-card p-8 rounded-[2.5rem] text-center">
              <h3 className="text-xl font-bold mb-8">Quick Log</h3>
              <div className="flex justify-between mb-8">
                {moods.map((m) => (
                  <button 
                    key={m.label}
                    onClick={() => setSelectedMood(m.label)}
                    className={cn(
                      "p-3 rounded-xl transition-all",
                      selectedMood === m.label ? "bg-white/10 scale-110" : "hover:bg-white/5"
                    )}
                  >
                    <m.icon className={cn("w-8 h-8", m.color)} />
                  </button>
                ))}
              </div>
              <button className="w-full py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20">
                 Add Mood Entry
              </button>
           </div>
        </div>

        {/* Right Column: Feed */}
        <div className="lg:col-span-8 space-y-6">
           <div className="flex items-center justify-between px-4">
              <h3 className="text-xl font-black">History</h3>
              <button className="p-2 text-foreground/40 hover:text-foreground transition-colors"><Filter className="w-5 h-5" /></button>
           </div>
           
           <div className="space-y-4">
              {moodHistory.map((log) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={log.id} 
                  className="glass-card p-8 rounded-[2.5rem] border-glass-border hover:border-primary/20 transition-all group"
                >
                   <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                         <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", log.bg)}>
                            <Smile className={cn("w-8 h-8", log.color)} />
                         </div>
                         <div>
                            <h4 className={cn("text-xl font-black", log.color)}>{log.mood}</h4>
                            <div className="flex items-center gap-2 text-foreground/30 font-black uppercase tracking-tighter text-xs mt-0.5">
                               <Clock className="w-3 h-3" />
                               <span>{log.time}</span>
                            </div>
                         </div>
                      </div>
                      <button className="p-2 text-foreground/10 hover:text-foreground transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                   </div>

                   <div className="flex flex-wrap gap-2 mb-6">
                      {log.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 border border-glass-border rounded-lg text-[10px] font-black uppercase text-foreground/40 tracking-wider">
                           {tag}
                        </span>
                      ))}
                   </div>

                   <div className="p-4 bg-white/5 rounded-2xl border border-glass-border">
                      <p className="text-sm font-bold text-foreground/60 italic">
                        Note: {log.note}
                      </p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

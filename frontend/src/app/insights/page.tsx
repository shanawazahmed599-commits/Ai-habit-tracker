"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  CheckCircle2, 
  Calendar, 
  Flame, 
  Activity,
  ArrowUpRight,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';

const completionData = [
  { name: 'Mon', count: 5 },
  { name: 'Tue', count: 6 },
  { name: 'Wed', count: 7 },
  { name: 'Thu', count: 5 },
  { name: 'Fri', count: 6 },
  { name: 'Sat', count: 11 },
  { name: 'Sun', count: 4 },
];

const comparativeData = [
  { name: 'Mon', last: 4, this: 5 },
  { name: 'Tue', last: 5, this: 6 },
  { name: 'Wed', last: 5, this: 7 },
  { name: 'Thu', last: 6, this: 5 },
  { name: 'Fri', last: 5, this: 6 },
  { name: 'Sat', last: 4, this: 11 },
  { name: 'Sun', last: 5, this: 4 },
];

const categoryData = [
  { name: 'Health', value: 40, color: '#f97316' },
  { name: 'Fitness', value: 30, color: '#ef4444' },
  { name: 'Mindfulness', value: 15, color: '#a855f7' },
  { name: 'Productivity', value: 10, color: '#3b82f6' },
  { name: 'Learning', value: 5, color: '#22c55e' },
];

const habitPerformance = [
  { name: 'Morning run', progress: 100, target: '5/5', icon: '🏃' },
  { name: 'Strength training', progress: 100, target: '3/3', icon: '💪' },
  { name: 'No phone after 10pm', progress: 100, target: '6/6', icon: '😴' },
  { name: 'Drink 2L of water', progress: 86, target: '6/7', icon: '💧' },
  { name: 'Side project — 1hr', progress: 83, target: '5/6', icon: '🚀' },
];

export default function InsightsPage() {
  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black">AI Insights</h2>
          <p className="text-foreground/60">Advanced behavior analysis and trends</p>
        </div>
      </div>

      {/* Header Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
         <MetricBox title="Completions" value="39" sub="+7 (+22%) vs last week" icon={Activity} />
         <MetricBox title="Completion rate" value="56%" sub="39/70 slots" icon={Target} />
         <MetricBox title="Best day" value="Sat" sub="11 habits completed" icon={Calendar} />
         <MetricBox title="Top habit" value="Morning run" sub="5/5 this week" icon={Flame} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Completions by Day */}
         <div className="glass-card p-10 rounded-[2.5rem]">
            <h3 className="text-xl font-bold mb-10">Completions by day</h3>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={completionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
                    <Bar dataKey="count" fill="url(#orangeGradient)" radius={[6, 6, 0, 0]} barSize={40} />
                    <defs>
                      <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#ea580c" />
                      </linearGradient>
                    </defs>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* This Week vs Last Week */}
         <div className="glass-card p-10 rounded-[2.5rem]">
            <h3 className="text-xl font-bold mb-10">This week vs last week</h3>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparativeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
                    <Bar dataKey="last" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} barSize={20} name="Last Week" />
                    <Bar dataKey="this" fill="#f97316" radius={[4, 4, 0, 0]} barSize={20} name="This Week" />
                    <Legend iconType="circle" />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* By Category Donut */}
         <div className="glass-card p-10 rounded-[2.5rem]">
            <h3 className="text-xl font-bold mb-10">By category</h3>
            <div className="h-72 relative">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
                  </PieChart>
               </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-8">
               {categoryData.map(c => (
                 <div key={c.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="text-[10px] font-black uppercase text-foreground/40">{c.name}</span>
                 </div>
               ))}
            </div>
         </div>

         {/* Habit Performance Bars */}
         <div className="glass-card p-10 rounded-[2.5rem]">
            <div className="flex items-center justify-between mb-10">
               <h3 className="text-xl font-bold">Habit performance</h3>
               <span className="text-xs font-bold text-foreground/30 uppercase tracking-widest">vs target this week</span>
            </div>
            <div className="space-y-6">
               {habitPerformance.map((habit) => (
                 <div key={habit.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <span className="text-xl">{habit.icon}</span>
                          <span className="text-sm font-bold">{habit.name}</span>
                       </div>
                       <span className="text-[10px] font-black uppercase text-foreground/40">{habit.target} • {habit.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${habit.progress}%` }}
                         className="h-full rounded-full"
                         style={{ backgroundColor: habit.progress === 100 ? '#22c55e' : '#f97316' }}
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

const MetricBox = ({ title, value, sub, icon: Icon }: any) => (
  <div className="glass-card p-8 rounded-[2.5rem] border-glass-border">
    <div className="flex items-center gap-3 mb-6">
       <div className="p-2 rounded-xl bg-white/5 text-foreground/20">
          <Icon className="w-5 h-5" />
       </div>
       <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">{title}</span>
    </div>
    <div className="flex items-baseline gap-2">
       <h4 className="text-4xl font-black">{value}</h4>
       {sub.includes('+') && <ArrowUpRight className="w-4 h-4 text-green-500" />}
    </div>
    <p className="text-[10px] font-black uppercase tracking-widest text-green-500/60 mt-2">{sub}</p>
  </div>
);

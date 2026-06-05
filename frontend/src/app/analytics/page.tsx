"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Target, 
  Flame, 
  Clock,
  PieChart as PieChartIcon,
  Activity,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw
} from 'lucide-react';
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
  Pie
} from 'recharts';
import { cn } from '@/lib/utils';

const dailyData = [
  { name: 'Mon', completion: 80, focus: 60 },
  { name: 'Tue', completion: 50, focus: 45 },
  { name: 'Wed', completion: 90, focus: 85 },
  { name: 'Thu', completion: 70, focus: 65 },
  { name: 'Fri', completion: 100, focus: 95 },
  { name: 'Sat', completion: 60, focus: 40 },
  { name: 'Sun', completion: 40, focus: 30 },
];

const habitProgress = [
  { name: 'Avoid Junk Food', value: 82, color: '#ef4444' },
  { name: 'Drink Water', value: 69, color: '#3b82f6' },
  { name: 'Workout Session', value: 67, color: '#a855f7' },
  { name: 'Read Pages', value: 56, color: '#ec4899' },
];

const statusDistribution = [
  { name: 'Completed', value: 68, color: '#22c55e' },
  { name: 'Failed', value: 5, color: '#ef4444' },
  { name: 'Skipped', value: 27, color: '#eab308' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black">Habit Insights</h2>
          <p className="text-foreground/60">View detailed statistics for all your active habits</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-2xl border border-glass-border">
          {['Week', 'Month', 'Year', 'All time'].map((t) => (
             <button key={t} className={cn(
               "px-6 py-2 rounded-xl text-xs font-bold transition-all",
               t === 'Year' ? "bg-primary text-white shadow-lg" : "text-foreground/40 hover:text-foreground"
             )}>{t}</button>
          ))}
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard title="Success Rate" value="68%" icon={TrendingUp} color="text-green-500" bg="bg-green-500/10" />
        <SummaryCard title="Completed" value="327" icon={CheckCircle2} color="text-blue-500" bg="bg-blue-500/10" />
        <SummaryCard title="Skipped" value="127" icon={RotateCcw} color="text-yellow-500" bg="bg-yellow-500/10" />
        <SummaryCard title="Failed" value="24" icon={XCircle} color="text-red-500" bg="bg-red-500/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Habit Progress Summary */}
        <div className="lg:col-span-8 glass-card rounded-[2.5rem] p-10">
          <h3 className="text-xl font-bold mb-10 flex items-center gap-3">
             <Activity className="text-primary w-6 h-6" />
             Habit Progress Summary
          </h3>
          <div className="space-y-8">
            {habitProgress.map((habit) => (
              <div key={habit.name} className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold">{habit.name}</span>
                  <span className="font-black text-foreground/40">{habit.value}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${habit.value}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: habit.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="lg:col-span-4 glass-card rounded-[2.5rem] p-10">
          <h3 className="text-xl font-bold mb-10">Habit Status Distribution</h3>
          <div className="h-64 relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                    data={statusDistribution}
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                 >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                 </Pie>
                 <Tooltip contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <span className="text-3xl font-black">68%</span>
                  <p className="text-[10px] font-bold text-foreground/40 uppercase">Total</p>
                </div>
             </div>
          </div>
          <div className="space-y-4 mt-8">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                   <span className="text-sm font-bold text-foreground/60">{item.name}</span>
                </div>
                <span className="text-sm font-black">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Productivity Trends */}
      <div className="glass-card rounded-[2.5rem] p-10">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-xl font-bold">Productivity Index</h3>
          <div className="flex gap-6">
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs text-foreground/40 font-bold uppercase">Focus</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <span className="text-xs text-foreground/40 font-bold uppercase">Completion</span>
             </div>
          </div>
        </div>
        <div className="h-80 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="completion" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
                <Bar dataKey="focus" fill="rgba(255,255,255,0.1)" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const SummaryCard = ({ title, value, icon: Icon, color, bg }: any) => (
  <div className="glass-card p-8 rounded-[2rem] flex flex-col items-center justify-center text-center group hover:border-primary/20 transition-all">
    <div className={cn("p-4 rounded-2xl mb-4 transition-transform group-hover:scale-110", bg)}>
      <Icon className={cn("w-6 h-6", color)} />
    </div>
    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-1">{title}</p>
    <h4 className="text-3xl font-black tracking-tight">{value}</h4>
  </div>
);

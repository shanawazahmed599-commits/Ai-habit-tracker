"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Flame, 
  Target, 
  Shield, 
  Zap, 
  Medal,
  Award,
  Sparkles,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';

const achievements = [
  {
    id: 1,
    title: 'Habit Hero',
    desc: 'Complete 10 habits in a single day',
    xp: 500,
    icon: Trophy,
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
    progress: 100,
    unlocked: true,
    date: 'May 12, 2026'
  },
  {
    id: 2,
    title: 'Atomic Starter',
    desc: 'Maintain a 7-day streak for any habit',
    xp: 300,
    icon: Flame,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
    progress: 100,
    unlocked: true,
    date: 'May 10, 2026'
  },
  {
    id: 3,
    title: 'Focus Master',
    desc: 'Log 100 hours of deep work focus',
    xp: 1000,
    icon: Shield,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    progress: 85,
    unlocked: false,
  },
  {
    id: 4,
    title: 'Social Butterfly',
    desc: 'Join 5 community challenges',
    xp: 200,
    icon: Users,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    progress: 40,
    unlocked: false,
  },
  {
    id: 5,
    title: 'Early Bird',
    desc: 'Complete a habit before 6 AM',
    xp: 400,
    icon: Zap,
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
    progress: 0,
    unlocked: false,
  },
  {
    id: 6,
    title: 'Consistency King',
    desc: 'Perfect month: 100% completion in 30 days',
    xp: 2500,
    icon: Medal,
    color: 'text-primary',
    bg: 'bg-primary/10',
    progress: 60,
    unlocked: false,
  }
];

import { Users } from 'lucide-react';

export default function AchievementsPage() {
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      {/* Header Stats */}
      <div className="relative overflow-hidden rounded-[3rem] glass-card p-12 border-primary/20">
        <div className="absolute top-0 right-0 p-8">
          <Award className="text-primary/10 w-64 h-64 rotate-12" />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2">Hall of Fame</h2>
          <p className="text-foreground/60 max-w-md">Your milestones and legendary feats. Each badge represents a step towards the best version of yourself.</p>
          
          <div className="flex gap-8 mt-10">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-black text-foreground/40 tracking-widest mb-1">Total Unlocked</span>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black">{unlockedCount}</span>
                <span className="text-lg font-bold text-foreground/20 mb-1">/ {achievements.length}</span>
              </div>
            </div>
            <div className="w-px h-12 bg-glass-border" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-black text-foreground/40 tracking-widest mb-1">Collection Points</span>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400 w-6 h-6" />
                <span className="text-4xl font-black">2,450</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((item, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={item.id}
            className={cn(
              "glass-card p-8 rounded-[2.5rem] relative group border-glass-border overflow-hidden",
              !item.unlocked && "opacity-60"
            )}
          >
            {!item.unlocked && (
              <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/10 p-4 rounded-2xl border border-glass-border">
                  <Lock className="w-8 h-8 text-white/40" />
                </div>
              </div>
            )}

            <div className="flex items-start justify-between mb-8">
              <div className={cn("p-4 rounded-2xl", item.bg)}>
                <item.icon className={cn("w-8 h-8", item.color)} />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full">+{item.xp} XP</span>
                {item.unlocked && <span className="text-[10px] font-bold text-foreground/40 mt-2">{item.date}</span>}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-sm text-foreground/60 mb-8">{item.desc}</p>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase">
                <span className="text-foreground/30">Progress</span>
                <span>{item.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  className={cn(
                    "h-full rounded-full",
                    item.unlocked ? "bg-primary" : "bg-foreground/20"
                  )} 
                />
              </div>
            </div>

            {item.unlocked && (
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Flame, Zap, User } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { getLevelProgress } from '@/lib/utils';

export default function Navbar() {
  const { user } = useUserStore();
  
  if (!user) return null;
  
  const { currentLevel, progress } = getLevelProgress(user.xp);

  return (
    <header className="fixed top-0 right-0 left-64 h-20 px-8 flex items-center justify-between z-40 bg-background/50 backdrop-blur-md border-b border-glass-border">
      <div className="flex items-center gap-4 bg-white/5 border border-glass-border rounded-2xl px-4 py-2 w-96">
        <Search className="w-5 h-5 text-foreground/40" />
        <input 
          type="text" 
          placeholder="Search habits, insights, or friends..."
          className="bg-transparent border-none focus:outline-none text-sm w-full text-foreground"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* Streak & XP info */}
        <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-2xl border border-glass-border">
          <div className="flex items-center gap-1.5">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="font-bold text-orange-500">14</span>
          </div>
          <div className="h-6 w-px bg-glass-border" />
          <div className="flex items-center gap-1.5">
            <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-bold text-yellow-400">{user.coins}</span>
          </div>
        </div>

        {/* Level Progress */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Level {currentLevel}</span>
            <span className="text-xs font-bold text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary to-secondary"
            />
          </div>
        </div>

        {/* User Profile */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 pl-4 border-l border-glass-border cursor-pointer"
        >
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold">{user.name}</span>
            <span className="text-xs text-foreground/50">Pro Member</span>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-primary/30">
            <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </header>
  );
}

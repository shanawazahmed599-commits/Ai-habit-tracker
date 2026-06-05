"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, Star, AlertCircle } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { useHabitStore } from '@/store/useHabitStore';
import { cn } from '@/lib/utils';

export default function DigitalPet() {
  const { user } = useUserStore();
  const { habits } = useHabitStore();
  
  const completedToday = habits.filter(h => h.completedCount >= h.targetCount).length;
  const completionRate = habits.length > 0 ? (completedToday / habits.length) : 0;
  
  const [mood, setMood] = useState('happy'); // happy, sad, excited, tired

  useEffect(() => {
    if (completionRate >= 0.8) setMood('excited');
    else if (completionRate >= 0.5) setMood('happy');
    else if (completionRate >= 0.2) setMood('tired');
    else setMood('sad');
  }, [completionRate]);

  const getPetEmoji = () => {
    switch(mood) {
      case 'excited': return '✨';
      case 'happy': return '🌟';
      case 'tired': return '💤';
      case 'sad': return '💔';
      default: return '✨';
    }
  };

  const getPetAvatar = () => {
    return `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${user?.name || 'Felix'}&backgroundColor=transparent`;
  };

  return (
    <div className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden group">
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 opacity-10 transition-colors duration-1000",
        mood === 'excited' ? "bg-primary" : mood === 'sad' ? "bg-red-500" : "bg-green-500"
      )} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Heart className="text-red-500 w-5 h-5 fill-red-500" />
            HabitX Buddy
          </h3>
          <span className="text-xs font-black text-foreground/40 uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full">
            {mood}
          </span>
        </div>

        <div className="flex flex-col items-center py-4">
          <div className="relative">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: mood === 'excited' ? [0, 5, -5, 0] : 0
              }}
              transition={{ 
                duration: mood === 'tired' ? 4 : 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-32 h-32 relative"
            >
              <img src={getPetAvatar()} alt="pet" className="w-full h-full drop-shadow-2xl" />
              <div className="absolute -top-2 -right-2 text-3xl">
                {getPetEmoji()}
              </div>
            </motion.div>
            
            {/* Shadow */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-4 bg-black/40 blur-xl rounded-full mt-4 mx-auto"
            />
          </div>

          <div className="mt-8 w-full space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5 uppercase tracking-tighter">
                <span className="text-foreground/40">Happiness</span>
                <span>{Math.round(completionRate * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-glass-border">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${completionRate * 100}%` }}
                  className={cn(
                    "h-full transition-all duration-1000",
                    completionRate > 0.7 ? "bg-green-500" : completionRate > 0.3 ? "bg-yellow-500" : "bg-red-500"
                  )}
                />
              </div>
            </div>
            
            <p className="text-sm text-center text-foreground/60 leading-relaxed italic">
              {mood === 'excited' ? "Your buddy is glowing! Keep it up!" : 
               mood === 'happy' ? "Your buddy feels great today." : 
               mood === 'tired' ? "Your buddy is feeling a bit low. Complete a habit?" : 
               "Your buddy is sad. Don't neglect your routines!"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center gap-1 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-glass-border group">
            <Zap className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-bold uppercase text-foreground/40">Evolve</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-glass-border group">
            <Star className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-bold uppercase text-foreground/40">Play</span>
          </button>
        </div>
      </div>
    </div>
  );
}

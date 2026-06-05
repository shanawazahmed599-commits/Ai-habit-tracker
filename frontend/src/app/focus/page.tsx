"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Wind, 
  Coffee, 
  Headphones, 
  CloudRain,
  Timer,
  Zap,
  Brain
} from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const ambientSounds = [
  { id: 'white', name: 'White Noise', icon: Wind },
  { id: 'rain', name: 'Soft Rain', icon: CloudRain },
  { id: 'lofi', name: 'Lofi Beats', icon: Headphones },
  { id: 'cafe', name: 'Busy Cafe', icon: Coffee },
];

export default function FocusModePage() {
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState('focus');
  const [activeSound, setActiveSound] = useState('none');

  useEffect(() => {
    let interval: any = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((time) => time - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(interval);
      setIsActive(false);
      toast.success(sessionType === 'focus' ? 'Session Complete! Time for a break.' : 'Break over! Ready to focus?');
    }
    return () => clearInterval(interval);
  }, [isActive, time, sessionType]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTime(sessionType === 'focus' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (mode: string) => {
    setSessionType(mode);
    setIsActive(false);
    setTime(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col items-center gap-12 pt-12">
      {/* Background Focus Orb */}
      <div className={cn(
        "fixed inset-0 pointer-events-none transition-all duration-1000 opacity-20",
        isActive ? "bg-primary blur-[150px]" : "bg-transparent"
      )} />

      <div className="text-center space-y-4 relative z-10">
        <h2 className="text-4xl font-bold tracking-tight">Deep Work Session</h2>
        <p className="text-foreground/60 max-w-lg mx-auto leading-relaxed">
          Silence the world and enter the flow state. Our AI optimizes break intervals 
          based on your cognitive fatigue patterns.
        </p>
      </div>

      <div className="flex gap-4 p-2 bg-white/5 rounded-[2rem] border border-glass-border relative z-10">
        <button 
          onClick={() => switchMode('focus')}
          className={cn(
            "px-8 py-3 rounded-2xl font-bold transition-all",
            sessionType === 'focus' ? "bg-primary text-white shadow-lg" : "hover:bg-white/5 text-foreground/40"
          )}
        >
          Focus (25m)
        </button>
        <button 
          onClick={() => switchMode('break')}
          className={cn(
            "px-8 py-3 rounded-2xl font-bold transition-all",
            sessionType === 'break' ? "bg-secondary text-white shadow-lg" : "hover:bg-white/5 text-foreground/40"
          )}
        >
          Short Break (5m)
        </button>
      </div>

      {/* Main Timer Display */}
      <div className="relative group">
        {/* Animated Rings */}
        <motion.div 
          animate={isActive ? { scale: [1, 1.05, 1], rotate: 360 } : {}}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-20px] rounded-full border border-primary/20 opacity-50"
        />
        <motion.div 
          animate={isActive ? { scale: [1, 1.1, 1], rotate: -360 } : {}}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-40px] rounded-full border border-secondary/10 opacity-30"
        />

        <div className="w-80 h-80 rounded-full glass-card border-2 border-glass-border flex flex-col items-center justify-center relative z-10 shadow-2xl">
          <span className="text-8xl font-black tracking-tighter tabular-nums mb-4">{formatTime(time)}</span>
          <div className="flex gap-4">
            <button 
              onClick={toggleTimer}
              className="w-16 h-16 rounded-2xl bg-foreground text-background flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
            >
              {isActive ? <Pause className="fill-current" /> : <Play className="fill-current translate-x-0.5" />}
            </button>
            <button 
              onClick={resetTimer}
              className="w-16 h-16 rounded-2xl bg-white/5 border border-glass-border flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Ambient Sound Controls */}
      <div className="glass-card p-8 rounded-[3rem] w-full max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Volume2 className="text-primary w-6 h-6" />
            <h3 className="text-xl font-bold">Ambient Soundscape</h3>
          </div>
          <span className="text-xs font-bold text-foreground/40 uppercase tracking-widest">Optional</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ambientSounds.map((sound) => (
            <button
              key={sound.id}
              onClick={() => setActiveSound(activeSound === sound.id ? 'none' : sound.id)}
              className={cn(
                "p-6 rounded-3xl border flex flex-col items-center gap-3 transition-all group",
                activeSound === sound.id 
                  ? "bg-primary/20 border-primary shadow-lg shadow-primary/10" 
                  : "bg-white/5 border-glass-border hover:bg-white/10"
              )}
            >
              <sound.icon className={cn(
                "w-8 h-8 transition-colors",
                activeSound === sound.id ? "text-primary" : "text-foreground/20 group-hover:text-foreground/60"
              )} />
              <span className="text-sm font-bold">{sound.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Focus Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <Zap className="text-orange-500 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-foreground/40 uppercase font-bold">Today's Focus</p>
            <h4 className="text-xl font-bold">145 mins</h4>
          </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Timer className="text-blue-500 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-foreground/40 uppercase font-bold">Sessions</p>
            <h4 className="text-xl font-bold">6 completed</h4>
          </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <Brain className="text-purple-500 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-foreground/40 uppercase font-bold">Deep Work XP</p>
            <h4 className="text-xl font-bold">+240 XP</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

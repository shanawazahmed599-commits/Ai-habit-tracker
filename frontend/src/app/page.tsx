"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Flame, 
  Droplets, 
  Book, 
  Dumbbell, 
  Compass,
  Palette,
  Briefcase
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f0f14] text-white selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex items-center justify-between max-w-7xl mx-auto left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
             <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tight">AI Habit Tracker</span>
        </div>
        <div className="flex items-center gap-8">
           <Link href="/login" className="text-sm font-bold text-foreground/60 hover:text-white transition-colors">Log in</Link>
           <Link href="/register" className="px-6 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
             Get started
           </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-48 pb-32 px-6 overflow-hidden">
        {/* Background Orbit Effect */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-40">
           <div className="relative w-full h-full">
              {/* Central AI Star */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-3xl flex items-center justify-center"
              >
                 <Sparkles className="w-16 h-16 text-primary drop-shadow-[0_0_15px_rgba(99,102,241,0.8)]" />
              </motion.div>

              {/* Orbiting Icons */}
              {[
                { icon: Droplets, color: 'text-blue-400', orbit: 250, duration: 20 },
                { icon: Dumbbell, color: 'text-orange-400', orbit: 320, duration: 25 },
                { icon: Book, color: 'text-purple-400', orbit: 380, duration: 30 },
                { icon: Palette, color: 'text-pink-400', orbit: 450, duration: 35 },
                { icon: Briefcase, color: 'text-green-400', orbit: 520, duration: 40 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: item.duration, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 left-1/2"
                  style={{ width: item.orbit * 2, height: item.orbit * 2, marginLeft: -item.orbit, marginTop: -item.orbit }}
                >
                  <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md"
                  >
                    <item.icon className={cn("w-8 h-8", item.color)} />
                  </div>
                </motion.div>
              ))}

              {/* Orbit Rings */}
              {[250, 320, 380, 450, 520].map((r, i) => (
                <div 
                  key={i}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/5 rounded-full"
                  style={{ width: r * 2, height: r * 2 }}
                />
              ))}
           </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-black uppercase tracking-widest text-primary">AI-powered habit coach</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl font-black leading-[1.1] mb-8"
            >
              Build habits that stick, with an AI that actually <span className="text-primary italic">knows you.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-foreground/40 leading-relaxed mb-12"
            >
              Track your habits, watch your streaks grow, and let AI turn your data into real encouragement — not generic motivation.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-6"
            >
              <Link href="/register" className="group px-10 py-5 bg-primary text-white rounded-[2rem] text-lg font-bold shadow-2xl shadow-primary/30 flex items-center gap-3 hover:scale-105 transition-all">
                Start free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/login" className="px-10 py-5 bg-white/5 border border-white/10 rounded-[2rem] text-lg font-bold hover:bg-white/10 transition-all">
                I have an account
              </Link>
            </motion.div>
          </div>

          {/* Preview Section */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="glass-card p-10 rounded-[3rem]"
            >
               <h3 className="text-xs font-black uppercase tracking-widest text-foreground/40 mb-8">Today</h3>
               <div className="space-y-4">
                  {[
                    { name: 'Drink 2L water', icon: Droplets, color: 'text-blue-400', bg: 'bg-blue-400/10', streak: 12 },
                    { name: 'Read 20 minutes', icon: Book, icon2: '📖', streak: 7 },
                    { name: 'Morning run', icon: Dumbbell, streak: 3 },
                  ].map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                       <div className="flex items-center gap-4">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 text-primary")}>
                             {h.icon ? <h.icon className="w-5 h-5" /> : h.icon2}
                          </div>
                          <span className="font-bold">{h.name}</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                          <span className="text-xs font-bold text-orange-500">{h.streak}</span>
                       </div>
                    </div>
                  ))}
               </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-10 rounded-[3rem]"
            >
               <div className="flex items-center gap-2 mb-8">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-primary">AI Weekly Report</h3>
               </div>
               <p className="text-sm text-foreground/60 leading-relaxed mb-10 italic">
                 "Big week for hydration — 7/7 on Drink 2L water! Your morning runs slipped to 3/5 on weekdays. Consistency pattern: you're strongest Mon-Wed. Try prepping shoes by the door tonight to protect tomorrow's momentum. Proud of you."
               </p>
               <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                     <span className="block text-2xl font-black mb-1">4</span>
                     <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/30">Streaks</span>
                  </div>
                  <div className="text-center">
                     <span className="block text-2xl font-black mb-1">86%</span>
                     <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/30">This week</span>
                  </div>
                  <div className="text-center">
                     <span className="block text-2xl font-black mb-1">28d</span>
                     <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/30">Best ever</span>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

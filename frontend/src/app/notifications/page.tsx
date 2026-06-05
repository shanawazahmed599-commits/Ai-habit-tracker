"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Flame, 
  Zap, 
  Trophy, 
  Target, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const notifications = [
  {
    id: 1,
    title: 'New Achievement!',
    desc: 'You unlocked "Atomic Starter" for your 7-day streak.',
    time: '2 mins ago',
    icon: Trophy,
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10',
    isNew: true
  },
  {
    id: 2,
    title: 'AI Insight Available',
    desc: 'Your AI coach has a new optimization tip for your morning routine.',
    time: '1 hour ago',
    icon: Sparkles,
    color: 'text-primary',
    bg: 'bg-primary/10',
    isNew: true
  },
  {
    id: 3,
    title: 'Streak at Risk!',
    desc: 'Don\'t forget your "Morning Yoga" habit. Complete it to save your 14-day streak.',
    time: '3 hours ago',
    icon: Flame,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
    isNew: false
  }
];

export default function NotificationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Notifications</h2>
          <p className="text-foreground/60 text-sm">Stay updated with your progress and AI insights</p>
        </div>
        <button className="text-sm font-bold text-primary hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={notif.id}
            className={cn(
              "glass-card p-6 rounded-[2rem] border border-glass-border flex gap-6 items-center hover:bg-white/5 transition-all cursor-pointer relative overflow-hidden",
              notif.isNew && "border-primary/30 bg-primary/5"
            )}
          >
            <div className={cn("p-4 rounded-2xl shrink-0", notif.bg)}>
              <notif.icon className={cn("w-6 h-6", notif.color)} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold">{notif.title}</h4>
                <span className="text-[10px] font-bold text-foreground/30 uppercase">{notif.time}</span>
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed">{notif.desc}</p>
            </div>
            {notif.isNew && (
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary animate-pulse" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

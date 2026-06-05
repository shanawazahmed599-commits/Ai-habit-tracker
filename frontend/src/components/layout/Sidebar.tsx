"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  BarChart3, 
  BrainCircuit, 
  Timer, 
  Users, 
  Settings,
  Bell,
  Sparkles,
  Trophy,
  HeartPulse,
  Wallet,
  Calendar,
  Activity,
  LineChart
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: CheckCircle2, label: 'Habits', href: '/habits' },
  { icon: Calendar, label: 'Weekly', href: '/weekly' },
  { icon: BrainCircuit, label: 'Insights', href: '/insights' },
  { icon: LineChart, label: 'Statistics', href: '/analytics' }, // Keeping analytics as Statistics
  { icon: HeartPulse, label: 'Wellness', href: '/wellness' },
  { icon: Wallet, label: 'Finance', href: '/finance' },
  { icon: Timer, label: 'Focus Mode', href: '/focus' },
  { icon: Trophy, label: 'Achievements', href: '/achievements' },
];

const secondaryItems = [
  { icon: Users, label: 'Community', href: '/community' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-card border-r border-glass-border p-4 flex flex-col z-50 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight gradient-text">HabitX AI</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 5 }}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  isActive 
                    ? "bg-primary/20 text-primary border border-primary/30" 
                    : "text-foreground/60 hover:text-foreground hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary")} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-glass-border space-y-1">
        {secondaryItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-white/10 text-foreground" 
                  : "text-foreground/60 hover:text-foreground hover:bg-white/5"
              )}>
                <item.icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

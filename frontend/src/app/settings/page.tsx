"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Moon, 
  Database, 
  HelpCircle,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const settingsGroups = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Profile Information', desc: 'Edit your name, avatar, and goals' },
      { icon: Shield, label: 'Security', desc: 'Password, 2FA, and session management' },
    ]
  },
  {
    title: 'Application',
    items: [
      { icon: Bell, label: 'Notifications', desc: 'Push, email, and smart reminders' },
      { icon: Moon, label: 'Appearance', desc: 'Themes, animations, and glassmorphism levels' },
      { icon: Smartphone, label: 'Devices', desc: 'Manage linked devices and sync' },
    ]
  },
  {
    title: 'Data & Privacy',
    items: [
      { icon: Database, label: 'Backup & Restore', desc: 'Export your habit data and streaks' },
      { icon: HelpCircle, label: 'Support', desc: 'Help center, FAQ, and feedback' },
    ]
  }
];

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div>
        <h2 className="text-3xl font-bold">Settings</h2>
        <p className="text-foreground/60 text-sm">Customize your HabitX AI experience</p>
      </div>

      <div className="space-y-10">
        {settingsGroups.map((group, i) => (
          <div key={group.title} className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-foreground/30 px-4">{group.title}</h3>
            <div className="glass-card rounded-[2.5rem] border border-glass-border overflow-hidden">
              {group.items.map((item, idx) => (
                <button 
                  key={item.label}
                  className={cn(
                    "w-full flex items-center gap-6 p-6 hover:bg-white/5 transition-all text-left group",
                    idx !== group.items.length - 1 && "border-b border-glass-border"
                  )}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold group-hover:text-primary transition-colors">{item.label}</h4>
                    <p className="text-sm text-foreground/40">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-foreground/20 group-hover:text-foreground transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-6">
          <button className="w-full flex items-center gap-4 p-6 rounded-[2rem] bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 text-red-500 font-bold transition-all group">
            <LogOut className="w-6 h-6" />
            <span>Sign Out from all devices</span>
            <ChevronRight className="ml-auto w-5 h-5 opacity-40" />
          </button>
        </div>
      </div>
    </div>
  );
}

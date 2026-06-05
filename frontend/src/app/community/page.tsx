"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  Trophy, 
  Plus, 
  Flame,
  Search,
  Globe,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const feedItems = [
  {
    id: 1,
    user: 'Sarah Miller',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    action: 'hit a 30-day streak!',
    habit: 'Daily Yoga',
    time: '2h ago',
    likes: 24,
    comments: 5,
    isCelebration: true
  },
  {
    id: 2,
    user: 'Alex Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    action: 'completed 500 pushups this week',
    habit: 'Pushup Challenge',
    time: '4h ago',
    likes: 18,
    comments: 2,
  },
  {
    id: 3,
    user: 'Emma Watson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    action: 'started a new habit',
    habit: 'Gratitude Journaling',
    time: '6h ago',
    likes: 12,
    comments: 1,
  }
];

const challenges = [
  { name: 'Water Warrior', goal: 'Drink 3L water for 7 days', participants: 1240, reward: '500 XP' },
  { name: 'Deep Work Sprint', goal: '120 min focus daily', participants: 850, reward: '300 XP' },
  { name: 'Early Bird', goal: 'Wake up at 5AM for 5 days', participants: 2100, reward: 'Badge: Sun' }
];

export default function CommunityPage() {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Feed Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-3xl font-bold">Community Feed</h2>
          <div className="flex gap-4">
            <button className="text-sm font-bold text-primary hover:underline">Trending</button>
            <button className="text-sm font-bold text-foreground/40 hover:text-foreground">Recent</button>
          </div>
        </div>

        {/* Create Post Placeholder */}
        <div className="glass-card p-6 rounded-3xl flex gap-4 border-primary/20">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-12 h-12 rounded-2xl" alt="me" />
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Share your progress or ask for motivation..."
              className="w-full bg-white/5 border border-glass-border rounded-2xl px-6 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
          <button className="bg-primary p-3 rounded-2xl text-white shadow-lg shadow-primary/20">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Feed List */}
        {feedItems.map((post) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={post.id}
            className="glass-card p-6 rounded-[2.5rem] relative overflow-hidden"
          >
            {post.isCelebration && (
              <div className="absolute top-0 right-0 p-4">
                <Sparkles className="text-yellow-400 w-6 h-6 animate-pulse" />
              </div>
            )}
            
            <div className="flex gap-4">
              <img src={post.avatar} className="w-14 h-14 rounded-2xl border border-glass-border" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-lg">{post.user}</h4>
                  <span className="text-sm text-foreground/40">{post.time}</span>
                </div>
                <p className="mt-1">
                  {post.action} <span className="font-bold text-primary">{post.habit}</span>
                </p>
                
                <div className="mt-6 flex items-center gap-6">
                  <button className="flex items-center gap-2 text-sm font-bold text-foreground/40 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-sm font-bold text-foreground/40 hover:text-primary transition-colors">
                    <MessageSquare className="w-5 h-5" />
                    {post.comments}
                  </button>
                  <button className="ml-auto text-foreground/20 hover:text-foreground">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sidebar Section */}
      <div className="space-y-8">
        {/* Global Challenges */}
        <div className="glass-card p-8 rounded-[2.5rem] border-secondary/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Trophy className="text-secondary w-5 h-5" />
              Live Challenges
            </h3>
            <Globe className="text-foreground/20 w-4 h-4" />
          </div>
          <div className="space-y-4">
            {challenges.map((challenge, i) => (
              <div key={i} className="p-4 bg-white/5 rounded-2xl border border-glass-border group hover:border-secondary/50 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm group-hover:text-secondary transition-colors">{challenge.name}</h4>
                  <span className="text-[10px] font-black text-secondary bg-secondary/10 px-2 py-0.5 rounded-full">{challenge.reward}</span>
                </div>
                <p className="text-xs text-foreground/40 mb-3">{challenge.goal}</p>
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(n => (
                      <img 
                        key={n}
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${n+i}`} 
                        className="w-6 h-6 rounded-full border-2 border-[#0f0f14]" 
                        alt="p" 
                      />
                    ))}
                    <div className="w-6 h-6 rounded-full bg-white/10 border-2 border-[#0f0f14] flex items-center justify-center text-[8px] font-bold">
                      +{challenge.participants - 3}
                    </div>
                  </div>
                  <button className="text-xs font-bold text-foreground hover:text-secondary transition-colors">Join Now</button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 border border-glass-border rounded-xl text-sm font-bold transition-all">
            View All Challenges
          </button>
        </div>

        {/* Top Performers */}
        <div className="glass-card p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-bold mb-6">Leaderboard</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-4">
                <span className={cn(
                  "w-6 text-sm font-black",
                  n === 1 ? "text-yellow-400" : n === 2 ? "text-slate-400" : "text-orange-400"
                )}>#{n}</span>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=leader${n}`} className="w-10 h-10 rounded-xl" alt="user" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold">User {n * 42}</h4>
                  <div className="flex items-center gap-1">
                    <Flame className="w-3 h-3 text-orange-500" />
                    <span className="text-[10px] font-bold text-foreground/40">{30 - n} Day Streak</span>
                  </div>
                </div>
                <span className="text-xs font-black text-primary">{(10 - n) * 1250} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

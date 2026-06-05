"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  Lightbulb, 
  TrendingUp,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const insights = [
  {
    type: 'success',
    icon: TrendingUp,
    title: 'Peak Productivity',
    desc: 'Your completion rate is 25% higher on Tuesdays. Capitalize on this by scheduling complex tasks early that day.',
    color: 'text-green-500',
    bg: 'bg-green-500/10'
  },
  {
    type: 'warning',
    icon: AlertTriangle,
    title: 'Burnout Risk',
    desc: 'Late night focus sessions are affecting your morning consistency. Try shifting your "Deep Work" to 7 PM.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10'
  },
  {
    type: 'info',
    icon: Lightbulb,
    title: 'New Habit Suggestion',
    desc: 'Based on your "Fitness" goals, adding "5-min Post-Workout Stretching" could improve recovery by 40%.',
    color: 'text-primary',
    bg: 'bg-primary/10'
  }
];

export default function AICoachPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm your HabitX AI Coach. I've analyzed your data from the last week. You're doing great with your Morning Workout, but I noticed some friction with your Reading habit. How can I help you optimize your schedule today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "That's a great question. Research shows that anchoring a new habit to an existing one (Habit Stacking) increases success rates by 70%. Try reading immediately after your morning coffee!" 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] flex gap-8">
      {/* Sidebar Insights */}
      <div className="w-1/3 flex flex-col gap-6 overflow-y-auto pr-2">
        <div className="glass-card rounded-3xl p-8 border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-primary w-6 h-6" />
            <h2 className="text-2xl font-bold">Life Score</h2>
          </div>
          <div className="text-center py-6">
            <span className="text-7xl font-black gradient-text">84</span>
            <p className="text-foreground/40 mt-2 font-medium">Optimal Balance</p>
          </div>
          <div className="space-y-4 mt-6">
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">Consistency</span>
              <span className="font-bold">92%</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[92%]" />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">Focus Quality</span>
              <span className="font-bold">78%</span>
            </div>
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-[78%]" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold px-2">Smart Insights</h3>
          {insights.map((insight, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className="glass-card p-6 rounded-2xl border-l-4 border-l-transparent hover:border-l-primary transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={cn("p-2 rounded-lg", insight.bg)}>
                  <insight.icon className={cn("w-5 h-5", insight.color)} />
                </div>
                <h4 className="font-bold">{insight.title}</h4>
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed">
                {insight.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 glass-card rounded-[40px] flex flex-col relative overflow-hidden">
        <div className="p-8 border-b border-glass-border flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center relative">
              <Brain className="text-primary w-7 h-7" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f0f14]" />
            </div>
            <div>
              <h3 className="text-xl font-bold">HabitX AI Coach</h3>
              <span className="text-xs text-green-500 font-bold uppercase tracking-wider">Online & Analyzing</span>
            </div>
          </div>
          <button className="p-3 hover:bg-white/5 rounded-2xl transition-all border border-glass-border">
            <RefreshCcw className="w-5 h-5 text-foreground/40" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={i}
                className={cn(
                  "flex",
                  msg.role === 'user' ? "justify-end" : "justify-start"
                )}
              >
                <div className={cn(
                  "max-w-[80%] p-5 rounded-3xl text-sm leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20" 
                    : "glass-card rounded-tl-none border-glass-border"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <div className="flex justify-start">
              <div className="glass-card px-6 py-4 rounded-3xl rounded-tl-none flex gap-2">
                <span className="w-2 h-2 bg-foreground/20 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-foreground/20 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 bg-foreground/20 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-8 pt-0">
          <div className="bg-white/5 border border-glass-border rounded-3xl p-2 flex items-center gap-2 focus-within:border-primary/50 transition-all">
            <input 
              type="text" 
              placeholder="Ask your coach anything..."
              className="flex-1 bg-transparent border-none focus:outline-none px-4 py-2 text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

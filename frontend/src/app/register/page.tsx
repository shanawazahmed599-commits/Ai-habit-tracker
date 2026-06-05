"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#fafaf7] flex items-center justify-center p-6 selection:bg-primary/20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-12">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
             <Sparkles className="text-white w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-[#0f0f14]">AI Habit Tracker</h1>
        </div>

        <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-black/5">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-[#0f0f14] mb-2">Create your account</h2>
            <p className="text-black/40 text-sm">Free forever. Takes 30 seconds.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-1">Name</label>
              <input 
                type="text" 
                placeholder="Your name" 
                className="w-full px-6 py-4 bg-[#f4f4f0] border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-[#0f0f14] placeholder:text-black/20 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-1">Email</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="w-full px-6 py-4 bg-[#f4f4f0] border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-[#0f0f14] placeholder:text-black/20 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-1">Password</label>
              <input 
                type="password" 
                placeholder="At least 6 characters" 
                className="w-full px-6 py-4 bg-[#f4f4f0] border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-[#0f0f14] placeholder:text-black/20 font-medium"
              />
            </div>

            <button className="w-full py-5 bg-gradient-to-r from-primary to-orange-500 text-white rounded-[1.5rem] font-black shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all mt-4">
              Create account
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-black/40 text-sm font-medium">
              Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

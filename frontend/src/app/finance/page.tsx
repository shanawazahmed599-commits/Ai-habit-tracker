"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  TrendingUp, 
  CreditCard, 
  Plus, 
  Search, 
  Filter,
  DollarSign,
  PieChart as PieIcon,
  ChevronRight
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip 
} from 'recharts';
import { cn } from '@/lib/utils';

const categoryData = [
  { name: 'Freelance', value: 186500, color: '#6366f1' },
  { name: 'Business', value: 69000, color: '#3b82f6' },
  { name: 'Salary', value: 60000, color: '#22c55e' },
  { name: 'Investments', value: 50000, color: '#eab308' },
  { name: 'Rental', value: 27200, color: '#f97316' },
];

const transactions = [
  { id: 1, title: 'Freelance Payout', type: 'income', amount: 45000, date: 'Today', category: 'Work' },
  { id: 2, title: 'Premium Subscription', type: 'expense', amount: 1200, date: 'Today', category: 'Digital' },
  { id: 3, title: 'Office Rent', type: 'expense', amount: 25000, date: 'Yesterday', category: 'Housing' },
  { id: 4, title: 'Client Payment', type: 'income', amount: 15000, date: 'Yesterday', category: 'Work' },
];

export default function FinancePage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold">Financial Overview</h2>
          <p className="text-foreground/60">Track income, expenses, and balance in one view</p>
        </div>
        <button className="px-6 py-3 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:scale-105 transition-all">
          <Plus className="w-5 h-5" />
          Add Transaction
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Total Balance & Accounts */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-10 rounded-[3rem] bg-gradient-to-br from-primary/20 to-transparent border-primary/20">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground/40 mb-2">Total Balance</h3>
            <div className="flex items-center gap-3">
              <span className="text-4xl font-black">₹ 283,800</span>
              <div className="p-1.5 bg-green-500/20 rounded-lg">
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/30">Accounts</h4>
              <button className="text-[10px] font-black text-primary hover:underline">Manage</button>
            </div>
            <div className="space-y-3">
              <div className="glass-card p-6 rounded-3xl flex items-center gap-4 hover:bg-white/5 transition-all cursor-pointer border-glass-border">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h5 className="font-bold">Default Account</h5>
                  <p className="text-xs text-foreground/40">Bank ending in •••• 4291</p>
                </div>
                <span className="font-black">₹ 286,600</span>
              </div>
              <div className="glass-card p-6 rounded-3xl flex items-center gap-4 hover:bg-white/5 transition-all cursor-pointer border-glass-border">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Wallet className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h5 className="font-bold">Personal Wallet</h5>
                  <p className="text-xs text-foreground/40">Cash on hand</p>
                </div>
                <span className="font-black text-red-500">-₹ 2,800</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cash Flow & Categories */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-[2.5rem]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Cash Flow</h3>
                <span className="text-[10px] font-black text-foreground/40 uppercase">All Time</span>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground/40 uppercase">Income</p>
                      <h4 className="font-black text-green-500">₹ 392,700</h4>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                      <ArrowDownLeft className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground/40 uppercase">Expenses</p>
                      <h4 className="font-black text-red-500">₹ 113,900</h4>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-glass-border flex items-center justify-between">
                  <span className="text-sm font-bold text-foreground/40">Total Profit</span>
                  <span className="text-xl font-black text-primary">₹ 278,800</span>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-[2.5rem]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Categories</h3>
                <PieIcon className="text-foreground/20 w-5 h-5" />
              </div>
              <div className="h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1a1a1f', border: 'none', borderRadius: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <div className="text-center">
                    <p className="text-[10px] font-bold text-foreground/40 uppercase">Income</p>
                    <span className="text-sm font-black">Split</span>
                   </div>
                </div>
              </div>
              <div className="space-y-2 mt-4 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-[10px] font-bold">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-foreground/40 uppercase">{cat.name}</span>
                    </div>
                    <span>₹ {cat.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transactions List */}
          <div className="glass-card p-8 rounded-[2.5rem]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Recent Transactions</h3>
              <div className="flex gap-4">
                <Search className="w-5 h-5 text-foreground/20 cursor-pointer hover:text-foreground transition-colors" />
                <Filter className="w-5 h-5 text-foreground/20 cursor-pointer hover:text-foreground transition-colors" />
              </div>
            </div>
            <div className="space-y-4">
              {transactions.map((t) => (
                <div key={t.id} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all group">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                    t.type === 'income' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                  )}>
                    {t.type === 'income' ? <ArrowUpRight className="w-6 h-6" /> : <ArrowDownLeft className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold">{t.title}</h5>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-foreground/30 uppercase">{t.category}</span>
                      <div className="w-1 h-1 rounded-full bg-foreground/20" />
                      <span className="text-[10px] font-black text-foreground/30 uppercase">{t.date}</span>
                    </div>
                  </div>
                  <span className={cn(
                    "font-black text-lg",
                    t.type === 'income' ? "text-green-500" : "text-foreground"
                  )}>
                    {t.type === 'income' ? '+' : '-'}₹ {t.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-white/5 hover:bg-white/10 border border-glass-border rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
              View All Transactions
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


import React from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { SpendingCategory } from '../types';

const CHART_DATA = [
  { name: 'MON', value: 120 },
  { name: 'TUE', value: 180 },
  { name: 'WED', value: 340 },
  { name: 'THU', value: 210 },
  { name: 'FRI', value: 290 },
  { name: 'SAT', value: 150 },
  { name: 'SUN', value: 420 },
];

const CATEGORIES: SpendingCategory[] = [
  { name: 'Food & Drinks', spent: 880, limit: 1000, icon: 'restaurant', color: 'bg-orange-500' },
  { name: 'Shopping', spent: 1050, limit: 1500, icon: 'shopping_bag', color: 'bg-primary' },
  { name: 'Housing', spent: 2200, limit: 2200, icon: 'home', color: 'bg-accent-teal' },
  { name: 'Entertainment', spent: 290, limit: 500, icon: 'movie', color: 'bg-purple-500' },
];

const StatsScreen: React.FC = () => {
  return (
    <div className="pb-32">
      <header className="flex items-center justify-between px-6 py-4 z-20">
        <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <h1 className="text-lg font-bold">Spending Analytics</h1>
        <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <span className="material-symbols-outlined">calendar_today</span>
        </button>
      </header>

      <section className="px-6 py-4">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800/50 rounded-2xl">
          <button className="flex-1 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white">Week</button>
          <button className="flex-1 py-2 text-xs font-bold text-slate-500">Month</button>
          <button className="flex-1 py-2 text-xs font-bold text-slate-500">Year</button>
        </div>
      </section>

      <section className="px-6 py-2 text-center">
        <p className="text-slate-500 text-sm font-medium">Total Spending</p>
        <h2 className="text-4xl font-bold mt-1">$2,840.50</h2>
        <p className="text-accent-teal text-xs font-bold mt-2 flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-sm">trending_down</span>
          12% less than last week
        </p>
      </section>

      <section className="px-6 py-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={CHART_DATA}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#135bec" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#135bec" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} 
                dy={10}
            />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#135bec" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </section>

      <section className="px-6 py-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Spending Categories</h3>
          <button className="text-primary text-xs font-bold">Details</button>
        </div>
        <div className="space-y-6">
          {CATEGORIES.map((cat, i) => {
            const percentage = (cat.spent / cat.limit) * 100;
            return (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-xl flex items-center justify-center bg-opacity-10 ${cat.color.replace('bg-', 'text-')}`}>
                      <div className={`absolute inset-0 opacity-10 rounded-xl ${cat.color}`}></div>
                      <span className="material-symbols-outlined">{cat.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold">{cat.name}</p>
                      <p className="text-[11px] text-slate-500">Left ${(cat.limit - cat.spent).toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold">${cat.spent.toLocaleString()} <span className="text-slate-400 font-normal">/ ${cat.limit.toLocaleString()}</span></p>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${percentage}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default StatsScreen;

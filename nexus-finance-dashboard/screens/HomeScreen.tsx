
import React from 'react';
import { Transaction } from '../types';

const RECENT_ACTIVITY: Transaction[] = [
  { id: '1', name: 'Apple Store', category: 'Electronic', amount: -1299.00, time: '2h ago', type: 'debit', icon: 'shopping_bag', color: 'bg-blue-100 dark:bg-blue-500/10 text-blue-600' },
  { id: '2', name: 'Monthly Salary', category: 'Income', amount: 4500.00, time: 'Yesterday', type: 'credit', icon: 'work', color: 'bg-green-100 dark:bg-green-500/10 text-green-600' },
  { id: '3', name: 'Starbucks', category: 'Food & Drink', amount: -6.50, time: 'Oct 24', type: 'debit', icon: 'coffee', color: 'bg-orange-100 dark:bg-orange-500/10 text-orange-600' },
  { id: '4', name: 'Uber', category: 'Transport', amount: -24.40, time: 'Oct 23', type: 'debit', icon: 'directions_car', color: 'bg-red-100 dark:bg-red-500/10 text-red-600' },
];

const HomeScreen: React.FC = () => {
  return (
    <div className="pb-32">
      <header className="flex items-center justify-between px-6 pt-12 pb-4 sticky top-0 z-20 bg-background-light dark:bg-background-dark">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBKp6rZYrq4QoTNpC6vKN-yjY8T6ECgXMlGb0_EJpFGePSQAhQPrYxGaDbuudI9rRQbr1GYu_7pH8YWJi-lNZAJYt0AcgvoLX8KiDSYVAN0bX-xQNybOt5QT3TiPgoNa8KX-j8CiNb3KBtAb5qefJW-9svaG1UnKJ0NYuaiW9TQdbxomDK-QfhA6rX1bc4DoCWCA8-EAxjlpj8skscLSUAVXBQnI6747RaGk6_50w4DUp0-43_UcZOYucoh6ckY3RVGl_2Yr_2V8d6f")'}}></div>
            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-background-dark rounded-full"></div>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Welcome back,</p>
            <h2 className="text-lg font-bold leading-tight">Alex Rivera</h2>
          </div>
        </div>
        <button className="relative flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-background-dark"></span>
        </button>
      </header>

      <section className="px-6 py-4">
        <div className="custom-gradient rounded-xl p-6 shadow-xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 size-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-4 -mb-4 size-24 bg-primary/20 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <p className="text-white/70 text-sm font-medium">Total Balance</p>
              <span className="material-symbols-outlined text-white/50 cursor-pointer">info</span>
            </div>
            <div className="flex items-baseline gap-2 mb-6">
              <h3 className="text-white text-3xl font-bold tracking-tight">$12,450.00</h3>
              <span className="text-xs font-medium bg-white/20 text-white px-2 py-0.5 rounded-full">+2.4%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                <div className="size-8 rounded-full border-2 border-primary/40 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined text-white text-xs">add</span>
                </div>
                <div className="size-8 rounded-full border-2 border-primary/40 bg-white/10 flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined text-white text-xs">sync</span>
                </div>
              </div>
              <button className="flex items-center gap-1.5 px-4 py-2 bg-white text-primary text-sm font-bold rounded-lg shadow-sm active:scale-95 transition-transform">
                <span>Deposit</span>
                <span className="material-symbols-outlined text-sm">trending_up</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4">
        <h3 className="px-6 text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">Quick Actions</h3>
        <div className="flex gap-4 overflow-x-auto px-6 hide-scrollbar">
          {[
            { label: 'Transfer', icon: 'sync_alt', color: 'bg-primary/10 text-primary' },
            { label: 'Pay', icon: 'payments', color: 'bg-orange-500/10 text-orange-500' },
            { label: 'Stats', icon: 'bar_chart', color: 'bg-purple-500/10 text-purple-500' },
            { label: 'Goals', icon: 'track_changes', color: 'bg-teal-500/10 text-teal-500' },
            { label: 'Bills', icon: 'receipt_long', color: 'bg-pink-500/10 text-pink-500' },
          ].map((action, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[70px]">
              <button className={`size-14 flex items-center justify-center rounded-xl transition-all active:scale-90 ${action.color}`}>
                <span className="material-symbols-outlined text-2xl">{action.icon}</span>
              </button>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{action.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Recent Activity</h3>
          <button className="text-xs font-bold text-primary">View All</button>
        </div>
        <div className="space-y-3">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-transform active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className={`size-12 rounded-lg flex items-center justify-center ${activity.color}`}>
                  <span className="material-symbols-outlined">{activity.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold">{activity.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{activity.category} • {activity.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${activity.type === 'credit' ? 'text-green-500' : 'text-slate-900 dark:text-white'}`}>
                  {activity.type === 'credit' ? '+' : '-'}${Math.abs(activity.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[10px] text-slate-400 capitalize">{activity.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;

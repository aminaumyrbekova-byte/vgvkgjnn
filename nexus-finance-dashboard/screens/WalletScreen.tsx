
import React from 'react';
import { Card } from '../types';

const CARDS: Card[] = [
  { id: '1', name: 'Virtual Platinum', number: '•••• •••• •••• 4290', balance: 4850.24, type: 'mastercard', patternClass: 'bg-gradient-to-br from-blue-600 to-blue-900 shadow-blue-500/20' },
  { id: '2', name: 'Business Debit', number: '•••• •••• •••• 8812', balance: 12040.00, type: 'visa', patternClass: 'bg-slate-900 border border-slate-800 shadow-slate-900/40' },
  { id: '3', name: 'Savings Plus', number: '•••• •••• •••• 1044', balance: 1200.50, type: 'mastercard', patternClass: 'bg-gradient-to-br from-indigo-500 to-indigo-800 shadow-indigo-500/20' },
];

const LINKED_ACCOUNTS = [
  { name: 'Standard Checking', inst: 'Financial Institution', balance: 24500.00, status: 'Active', icon: 'account_balance', color: 'bg-blue-600/20 text-blue-400' },
  { name: 'Digital Wallet', inst: 'Online Payments', balance: 1420.55, status: 'Active', icon: 'account_balance_wallet', color: 'bg-indigo-600/20 text-indigo-400' },
  { name: 'Rainy Day Fund', inst: 'High-Yield Savings', balance: 8000.00, status: 'Linked', icon: 'savings', color: 'bg-emerald-600/20 text-emerald-400' },
];

const WalletScreen: React.FC = () => {
  return (
    <div className="pb-32 bg-background-dark min-h-screen text-white">
      <header className="flex items-center justify-between px-6 pt-14 pb-4 bg-background-dark sticky top-0 z-20">
        <h1 className="text-2xl font-bold tracking-tight">My Wallet</h1>
        <div className="flex gap-3">
          <button className="flex size-10 items-center justify-center rounded-full bg-slate-800/50 text-slate-300">
            <span className="material-symbols-outlined">search</span>
          </button>
          <div className="size-10 rounded-full bg-cover bg-center border border-slate-700" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBKp6rZYrq4QoTNpC6vKN-yjY8T6ECgXMlGb0_EJpFGePSQAhQPrYxGaDbuudI9rRQbr1GYu_7pH8YWJi-lNZAJYt0AcgvoLX8KiDSYVAN0bX-xQNybOt5QT3TiPgoNa8KX-j8CiNb3KBtAb5qefJW-9svaG1UnKJ0NYuaiW9TQdbxomDK-QfhA6rX1bc4DoCWCA8-EAxjlpj8skscLSUAVXBQnI6747RaGk6_50w4DUp0-43_UcZOYucoh6ckY3RVGl_2Yr_2V8d6f")'}}></div>
        </div>
      </header>

      <section className="py-4">
        <div className="flex gap-4 overflow-x-auto px-6 hide-scrollbar snap-x snap-mandatory">
          {CARDS.map((card) => (
            <div key={card.id} className={`min-w-[300px] h-[190px] rounded-2xl p-6 flex flex-col justify-between shadow-2xl snap-center relative overflow-hidden ${card.patternClass}`}>
              <div className="flex justify-between items-start z-10">
                <span className="font-medium text-white/90">{card.name}</span>
                <div className="size-8 bg-white/20 rounded backdrop-blur-sm"></div>
              </div>
              <div className="z-10">
                <p className="text-lg tracking-[0.2em] font-medium mb-1">{card.number}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase text-white/50 tracking-wider">Balance</p>
                    <p className="text-xl font-bold">${card.balance.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                  </div>
                  <div className="flex items-center">
                    {card.type === 'mastercard' ? (
                      <div className="flex -space-x-2">
                        <div className="size-8 rounded-full bg-red-500/80"></div>
                        <div className="size-8 rounded-full bg-yellow-500/80"></div>
                      </div>
                    ) : (
                      <div className="italic font-bold text-white/40">VISA</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-1.5 mt-4">
          <div className="h-1 w-4 bg-primary rounded-full"></div>
          <div className="h-1 w-1.5 bg-slate-700 rounded-full"></div>
          <div className="h-1 w-1.5 bg-slate-700 rounded-full"></div>
        </div>
      </section>

      <section className="px-6 py-6 grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 bg-slate-800/40 hover:bg-slate-800/60 border border-slate-700/50 py-3 rounded-xl transition-all">
          <span className="material-symbols-outlined text-xl text-primary">add_card</span>
          <span className="text-sm font-semibold">Add New Card</span>
        </button>
        <button className="flex items-center justify-center gap-2 bg-slate-800/40 hover:bg-slate-800/60 border border-slate-700/50 py-3 rounded-xl transition-all">
          <span className="material-symbols-outlined text-xl text-primary">history</span>
          <span className="text-sm font-semibold">History</span>
        </button>
      </section>

      <section className="px-6 py-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Linked Accounts</h3>
          <button className="text-xs font-bold text-primary">Manage</button>
        </div>
        <div className="space-y-3">
          {LINKED_ACCOUNTS.map((acc, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50 active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-4">
                <div className={`size-12 rounded-xl flex items-center justify-center ${acc.color}`}>
                  <span className="material-symbols-outlined">{acc.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold">{acc.name}</p>
                  <p className="text-[11px] text-slate-500 italic">{acc.inst}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">${acc.balance.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                <p className={`text-[10px] ${acc.status === 'Active' ? 'text-green-500' : 'text-slate-500'}`}>{acc.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WalletScreen;

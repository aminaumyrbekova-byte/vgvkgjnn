
import React from 'react';
import { Screen } from '../types';

interface NavbarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeScreen, onNavigate }) => {
  return (
    <nav className="absolute bottom-0 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-6 pt-3 pb-8 flex justify-between items-center z-[50]">
      <button 
        onClick={() => onNavigate(Screen.HOME)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.HOME ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.HOME ? 'fill' : ''}`}>home</span>
        <span className="text-[10px] font-bold">Home</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.WALLET)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.WALLET ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.WALLET ? 'fill' : ''}`}>account_balance_wallet</span>
        <span className="text-[10px] font-medium">Wallet</span>
      </button>

      <div className="relative -top-6">
        <button className="size-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      <button 
        onClick={() => onNavigate(Screen.STATS)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.STATS ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.STATS ? 'fill' : ''}`}>analytics</span>
        <span className="text-[10px] font-medium">Stats</span>
      </button>

      <button 
        onClick={() => onNavigate(Screen.PROFILE)}
        className={`flex flex-col items-center gap-1 transition-colors ${activeScreen === Screen.PROFILE ? 'text-primary' : 'text-slate-400 dark:text-slate-500'}`}
      >
        <span className={`material-symbols-outlined ${activeScreen === Screen.PROFILE ? 'fill' : ''}`}>person</span>
        <span className="text-[10px] font-medium">Profile</span>
      </button>
    </nav>
  );
};

export default Navbar;

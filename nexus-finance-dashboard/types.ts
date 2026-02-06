
export enum Screen {
  HOME = 'home',
  WALLET = 'wallet',
  STATS = 'stats',
  PROFILE = 'profile'
}

export interface Transaction {
  id: string;
  name: string;
  category: string;
  amount: number;
  time: string;
  type: 'debit' | 'credit';
  icon: string;
  color: string;
}

export interface SpendingCategory {
  name: string;
  spent: number;
  limit: number;
  icon: string;
  color: string;
}

export interface Card {
  id: string;
  name: string;
  number: string;
  balance: number;
  type: 'visa' | 'mastercard';
  patternClass: string;
}

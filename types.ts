
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: TransactionType;
}

export interface Budget {
  category: string;
  limit: number;
  spent: number;
}

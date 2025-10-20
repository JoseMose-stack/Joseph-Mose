
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Budget from './components/Budget';
import Investments from './components/Investments';
import Transactions from './components/Transactions';
import { Transaction, Budget as BudgetType } from './types';
import { CATEGORIES } from './constants';

type View = 'dashboard' | 'transactions' | 'budget' | 'investments';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([
    // Sample Data
    { id: 1, date: '2024-07-15', description: 'Groceries at Naivas', category: 'Food & Groceries', amount: 3500, type: 'expense' },
    { id: 2, date: '2024-07-15', description: 'Salary', category: 'Salary', amount: 80000, type: 'income' },
    { id: 3, date: '2024-07-16', description: 'Matatu to Town', category: 'Transport', amount: 100, type: 'expense' },
    { id: 4, date: '2024-07-17', description: 'Coffee with friend', category: 'Entertainment', amount: 500, type: 'expense' },
    { id: 5, date: '2024-07-18', description: 'Airtel Data Bundles', category: 'Utilities', amount: 1000, type: 'expense' },
  ]);

  const [budgets, setBudgets] = useState<BudgetType[]>(
    CATEGORIES.map(category => ({
      category,
      limit: 5000, // Default budget
      spent: 0,
    }))
  );

  const updatedBudgets = useMemo(() => {
    const spendingByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
      }, {} as { [key: string]: number });

    return budgets.map(b => ({
      ...b,
      spent: spendingByCategory[b.category] || 0,
    }));
  }, [transactions, budgets]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard transactions={transactions} budgets={updatedBudgets} />;
      case 'transactions':
        return <Transactions transactions={transactions} addTransaction={addTransaction} />;
      case 'budget':
        return <Budget budgets={updatedBudgets} setBudgets={setBudgets} transactions={transactions} />;
      case 'investments':
        return <Investments />;
      default:
        return <Dashboard transactions={transactions} budgets={updatedBudgets} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;

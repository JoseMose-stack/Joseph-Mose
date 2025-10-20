
import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { CATEGORIES, INCOME_CATEGORIES } from '../constants';

interface TransactionsProps {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const Transactions: React.FC<TransactionsProps> = ({ transactions, addTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [type, setType] = useState<TransactionType>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    addTransaction({
      date,
      description,
      amount: parseFloat(amount),
      category,
      type,
    });
    
    // Reset form
    setDescription('');
    setAmount('');
    setCategory(type === 'expense' ? CATEGORIES[0] : INCOME_CATEGORIES[0]);
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'expense' ? CATEGORIES[0] : INCOME_CATEGORIES[0]);
  };

  const categoryOptions = type === 'expense' ? CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Add New Transaction</h2>
        <div className="mb-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
            <p className="font-bold">Privacy Note</p>
            <p className="text-sm">For your security, this web app cannot automatically read your SMS messages. Please add your transactions manually.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex rounded-md shadow-sm">
              <button type="button" onClick={() => handleTypeChange('expense')} className={`px-4 py-2 border border-gray-300 text-sm font-medium rounded-l-md ${type === 'expense' ? 'bg-red-500 text-white' : 'bg-white text-gray-700'}`}>Expense</button>
              <button type="button" onClick={() => handleTypeChange('income')} className={`px-4 py-2 border border-gray-300 text-sm font-medium rounded-r-md -ml-px ${type === 'income' ? 'bg-green-500 text-white' : 'bg-white text-gray-700'}`}>Income</button>
            </div>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (KES)</label>
            <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
              {categoryOptions.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Add Transaction</button>
        </form>
      </div>
      <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Transaction History</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.slice().reverse().map(t => (
                        <tr key={t.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{t.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{t.description}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{t.category}</td>
                            <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                {t.type === 'income' ? '+' : '-'} KES {t.amount.toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Transactions;

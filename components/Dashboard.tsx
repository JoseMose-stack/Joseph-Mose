
import React, { useMemo, useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Transaction, Budget } from '../types';
import { getFinancialAnalysis } from '../services/geminiService';

interface DashboardProps {
  transactions: Transaction[];
  budgets: Budget[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1943'];

const Card: React.FC<{title: string, value: string, className?: string}> = ({title, value, className}) => (
    <div className={`bg-white p-6 rounded-lg shadow-md ${className}`}>
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ transactions }) => {
    const [aiInsight, setAiInsight] = useState('');
    const [isLoading, setIsLoading] = useState(false);

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const data = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        const existing = acc.find(item => item.name === t.category);
        if (existing) {
          existing.value += t.amount;
        } else {
          acc.push({ name: t.category, value: t.amount });
        }
        return acc;
      }, [] as { name: string; value: number }[]);
    return data.sort((a,b) => b.value - a.value);
  }, [transactions]);

  const handleGetAnalysis = async () => {
      setIsLoading(true);
      setAiInsight('');
      const insight = await getFinancialAnalysis(transactions);
      setAiInsight(insight);
      setIsLoading(false);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Income" value={`KES ${totalIncome.toLocaleString()}`} className="border-l-4 border-green-500" />
        <Card title="Total Expense" value={`KES ${totalExpense.toLocaleString()}`} className="border-l-4 border-red-500" />
        <Card title="Current Balance" value={`KES ${balance.toLocaleString()}`} className="border-l-4 border-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Spending Breakdown</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={spendingByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                  {spendingByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `KES ${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">AI Financial Advisor</h3>
            <p className="text-sm text-gray-600 mb-4">Get personalized insights on your spending habits from our AI.</p>
            <button onClick={handleGetAnalysis} disabled={isLoading} className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors">
                {isLoading ? 'Analyzing...' : 'Get AI Analysis'}
            </button>
            {aiInsight && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
                    <p className="text-sm text-gray-800 whitespace-pre-wrap">{aiInsight}</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

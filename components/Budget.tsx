
import React, { useState } from 'react';
import { Budget as BudgetType, Transaction } from '../types';
import { getBudgetPlan } from '../services/geminiService';

interface BudgetProps {
  budgets: BudgetType[];
  setBudgets: React.Dispatch<React.SetStateAction<BudgetType[]>>;
  transactions: Transaction[];
}

const BudgetItem: React.FC<{ budget: BudgetType, onUpdate: (category: string, limit: number) => void }> = ({ budget, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newLimit, setNewLimit] = useState(budget.limit);
  const progress = (budget.spent / budget.limit) * 100;

  const handleSave = () => {
    onUpdate(budget.category, newLimit);
    setIsEditing(false);
  }

  let progressBarColor = 'bg-primary';
  if (progress > 75) progressBarColor = 'bg-yellow-500';
  if (progress >= 100) progressBarColor = 'bg-accent';

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-gray-700">{budget.category}</h4>
        {isEditing ? (
            <div className="flex items-center space-x-2">
                 <input type="number" value={newLimit} onChange={(e) => setNewLimit(Number(e.target.value))} className="w-24 text-right border border-gray-300 rounded-md shadow-sm py-1 px-2 focus:outline-none focus:ring-primary focus:border-primary"/>
                 <button onClick={handleSave} className="text-xs bg-primary text-white px-2 py-1 rounded">Save</button>
            </div>
        ) : (
            <div className="flex items-center space-x-2">
                <p className="text-sm text-gray-600">KES {budget.spent.toLocaleString()} / <span className="font-medium">{budget.limit.toLocaleString()}</span></p>
                <button onClick={() => setIsEditing(true)} className="text-xs text-blue-600 hover:underline">Edit</button>
            </div>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`${progressBarColor} h-2.5 rounded-full`} style={{ width: `${Math.min(progress, 100)}%` }}></div>
      </div>
    </div>
  );
};

const Budget: React.FC<BudgetProps> = ({ budgets, setBudgets, transactions }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleUpdateBudget = (category: string, limit: number) => {
        setBudgets(prev => prev.map(b => b.category === category ? { ...b, limit } : b));
    };

    const handleAIBudgetPlan = async () => {
        setIsLoading(true);
        const planJsonString = await getBudgetPlan(transactions);
        try {
            const plan = JSON.parse(planJsonString);
            if (plan.error) {
                 alert(plan.error);
            } else {
                setBudgets(prev => prev.map(b => ({
                    ...b,
                    limit: plan[b.category] || b.limit,
                })));
                if(plan.summary) {
                    alert(`AI Suggestion: ${plan.summary}`);
                }
            }
        } catch (error) {
            console.error("Failed to parse AI budget plan", error);
            alert("The AI returned an invalid response. Please try again.");
        }
        setIsLoading(false);
    };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">My Budgets</h2>
        <button onClick={handleAIBudgetPlan} disabled={isLoading} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors">
            {isLoading ? 'Planning...' : '✨ Plan with AI'}
        </button>
      </div>
      <div className="space-y-4">
        {budgets.map((budget) => (
          <BudgetItem key={budget.category} budget={budget} onUpdate={handleUpdateBudget} />
        ))}
      </div>
    </div>
  );
};

export default Budget;

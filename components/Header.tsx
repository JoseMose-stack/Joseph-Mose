
import React from 'react';

type View = 'dashboard' | 'transactions' | 'budget' | 'investments';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItems: { id: View; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'budget', label: 'Budget' },
    { id: 'investments', label: 'Investments' },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <WalletIcon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-gray-800 ml-2">KenyaBest Finance</h1>
          </div>
          <nav className="hidden md:flex space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentView === item.id
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="md:hidden pb-4">
            <nav className="flex space-x-2 overflow-x-auto">
                 {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentView(item.id)}
                        className={`flex-shrink-0 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        currentView === item.id
                            ? 'bg-primary text-white'
                            : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

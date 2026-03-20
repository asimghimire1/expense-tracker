import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Wallet, Landmark, PieChart, ReceiptText, Cloud } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [budget, setBudget] = useState(100000);
  const [expenses, setExpenses] = useState([]);
  
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Bank');

  // Load initial data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_URL}/data`);
        const data = await response.json();
        setBudget(data.budget);
        setExpenses(data.expenses || []);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleBudgetChange = async (e) => {
    const newBudget = Number(e.target.value);
    setBudget(newBudget);
    
    try {
      await fetch(`${API_URL}/budget`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: newBudget })
      });
    } catch (error) {
      console.error('Error updating budget:', error);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!description || !amount || isNaN(amount) || Number(amount) <= 0) return;

    const newExpense = {
      date: new Date().toLocaleDateString(),
      description,
      amount: Number(amount),
      method,
      createdAt: Date.now()
    };

    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newExpense)
      });
      const savedExpense = await response.json();
      setExpenses([savedExpense, ...expenses]);
      setDescription('');
      setAmount('');
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/expenses/${id}`, { method: 'DELETE' });
      setExpenses(expenses.filter(expense => expense.id !== id));
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  // Calculations
  const totalCashSpent = expenses
    .filter(e => e.method === 'Cash')
    .reduce((sum, e) => sum + e.amount, 0);
    
  const totalBankSpent = expenses
    .filter(e => e.method === 'Bank')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalSpent = totalCashSpent + totalBankSpent;
  const remaining = budget - totalSpent;

  // Formatting helper
  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'NPR',
      maximumFractionDigits: 0
    }).format(num).replace('NPR', 'Rs.');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Cloud className="w-12 h-12 text-emerald-500 mx-auto mb-4 animate-pulse" />
          <p className="text-slate-600">Loading your data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">1 Lakh Budget Splitter</h1>
            <p className="text-slate-500 mt-1">Track your expenses easily between Cash and Bank</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm border border-slate-200">
            <Cloud className="w-4 h-4 text-emerald-500 mr-1" title="Local Database" />
            <label className="text-sm font-medium text-slate-600 ml-2">Total Budget:</label>
            <input 
              type="number" 
              value={budget}
              onChange={handleBudgetChange}
              className="w-32 p-2 bg-slate-50 border border-slate-200 rounded-md font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Remaining Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between overflow-hidden relative">
            <div className={`absolute top-0 left-0 w-full h-1 ${remaining >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
            <div className="flex items-center gap-3 text-slate-600 mb-2">
              <PieChart className={`w-5 h-5 ${remaining >= 0 ? 'text-emerald-500' : 'text-red-500'}`} />
              <h3 className="font-medium">Total Remaining</h3>
            </div>
            <p className={`text-3xl font-bold ${remaining >= 0 ? 'text-slate-900' : 'text-red-600'}`}>
              {formatCurrency(remaining)}
            </p>
          </div>

          {/* Total Spent Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 text-slate-600 mb-2">
              <ReceiptText className="w-5 h-5 text-blue-500" />
              <h3 className="font-medium">Total Spent</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatCurrency(totalSpent)}
            </p>
          </div>

          {/* Bank Spent Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 text-slate-600 mb-2">
              <Landmark className="w-5 h-5 text-indigo-500" />
              <h3 className="font-medium">Spent via Bank</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatCurrency(totalBankSpent)}
            </p>
          </div>

          {/* Cash Spent Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 text-slate-600 mb-2">
              <Wallet className="w-5 h-5 text-amber-500" />
              <h3 className="font-medium">Spent via Cash</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {formatCurrency(totalCashSpent)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          
          {/* Add Expense Form */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Add New Expense</h2>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">What is the use for?</label>
                <input
                  type="text"
                  placeholder="e.g., Office Rent, Groceries"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">How much?</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">Rs.</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-2.5 pl-10 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                    required
                    min="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMethod('Bank')}
                    className={`p-2.5 rounded-lg border font-medium flex items-center justify-center gap-2 transition-colors ${
                      method === 'Bank' 
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Landmark className="w-4 h-4" /> Bank
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('Cash')}
                    className={`p-2.5 rounded-lg border font-medium flex items-center justify-center gap-2 transition-colors ${
                      method === 'Cash' 
                        ? 'bg-amber-50 border-amber-200 text-amber-700' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Wallet className="w-4 h-4" /> Cash
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-slate-900 text-white p-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
              >
                <Plus className="w-5 h-5" /> Add to Sheet
              </button>
            </form>
          </div>

          {/* Expenses Table */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800">Expense History</h2>
              <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {expenses.length} records
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm">
                    <th className="p-4 font-medium">Date</th>
                    <th className="p-4 font-medium">Use / Description</th>
                    <th className="p-4 font-medium">Method</th>
                    <th className="p-4 font-medium text-right">Amount</th>
                    <th className="p-4 font-medium w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {expenses.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-slate-400">
                        No expenses recorded yet. Start adding them above!
                      </td>
                    </tr>
                  ) : (
                    expenses.map((expense) => (
                      <tr key={expense.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="p-4 text-sm text-slate-500">{expense.date}</td>
                        <td className="p-4 font-medium text-slate-800">{expense.description}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            expense.method === 'Bank' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {expense.method === 'Bank' ? <Landmark className="w-3 h-3" /> : <Wallet className="w-3 h-3" />}
                            {expense.method}
                          </span>
                        </td>
                        <td className="p-4 text-right font-medium text-slate-900">
                          {formatCurrency(expense.amount)}
                        </td>
                        <td className="p-4 text-right">
                          <button 
                            onClick={() => handleDelete(expense.id)}
                            className="text-slate-300 hover:text-red-500 transition-colors p-1"
                            title="Delete record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

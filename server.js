import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize data file if it doesn't exist
const initializeDataFile = () => {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      budget: 100000,
      expenses: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
};

// Read data from file
const readData = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    initializeDataFile();
    return { budget: 100000, expenses: [] };
  }
};

// Write data to file
const writeData = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing data:', error);
  }
};

// Routes

// Get all data
app.get('/api/data', (req, res) => {
  const data = readData();
  res.json(data);
});

// Update budget
app.put('/api/budget', (req, res) => {
  const { amount } = req.body;
  const data = readData();
  data.budget = amount;
  writeData(data);
  res.json({ success: true, budget: amount });
});

// Add expense
app.post('/api/expenses', (req, res) => {
  const data = readData();
  const newExpense = {
    id: Date.now().toString(),
    ...req.body
  };
  data.expenses.push(newExpense);
  writeData(data);
  res.json(newExpense);
});

// Get all expenses
app.get('/api/expenses', (req, res) => {
  const data = readData();
  // Sort by createdAt newest first
  const sorted = data.expenses.sort((a, b) => b.createdAt - a.createdAt);
  res.json(sorted);
});

// Delete expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const data = readData();
  data.expenses = data.expenses.filter(exp => exp.id !== id);
  writeData(data);
  res.json({ success: true });
});

// Update expense (PATCH)
app.patch('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const data = readData();
  const expenseIndex = data.expenses.findIndex(exp => exp.id === id);
  
  if (expenseIndex === -1) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  
  data.expenses[expenseIndex] = {
    ...data.expenses[expenseIndex],
    ...req.body
  };
  
  writeData(data);
  res.json(data.expenses[expenseIndex]);
});

// Initialize and start server
initializeDataFile();
app.listen(PORT, () => {
  console.log(`Budget Splitter API running on http://localhost:${PORT}`);
  console.log('Data is stored in:', DATA_FILE);
});

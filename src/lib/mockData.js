// ── Categories with their colors for charts ──
export const CATEGORIES = {
  'Food & Dining': { color: '#f59e0b', icon: '🍔' },
  'Transportation': { color: '#06b6d4', icon: '🚗' },
  'Shopping': { color: '#ec4899', icon: '🛍️' },
  'Entertainment': { color: '#8b5cf6', icon: '🎬' },
  'Healthcare': { color: '#10b981', icon: '🏥' },
  'Utilities': { color: '#6366f1', icon: '💡' },
  'Rent': { color: '#ef4444', icon: '🏠' },
  'Salary': { color: '#10b981', icon: '💰' },
  'Freelance': { color: '#06b6d4', icon: '💻' },
  'Investment': { color: '#8b5cf6', icon: '📈' },
  'Refund': { color: '#f59e0b', icon: '↩️' },
  'Other': { color: '#9ca3af', icon: '📦' },
};

// ── Generate realistic mock transactions ──
let nextId = 1;
function tx(date, description, amount, category, type) {
  return {
    id: nextId++,
    date,
    description,
    amount: Math.abs(amount),
    category,
    type, // 'income' | 'expense'
  };
}

export const initialTransactions = [
  // January 2026
  tx('2026-01-02', 'Monthly Salary', 5200, 'Salary', 'income'),
  tx('2026-01-03', 'Rent Payment', 1400, 'Rent', 'expense'),
  tx('2026-01-05', 'Grocery Store', 85.40, 'Food & Dining', 'expense'),
  tx('2026-01-07', 'Electric Bill', 94.20, 'Utilities', 'expense'),
  tx('2026-01-08', 'Netflix Subscription', 15.99, 'Entertainment', 'expense'),
  tx('2026-01-10', 'Uber Ride', 24.50, 'Transportation', 'expense'),
  tx('2026-01-12', 'Freelance Project – Logo', 750, 'Freelance', 'income'),
  tx('2026-01-14', 'New Running Shoes', 120, 'Shopping', 'expense'),
  tx('2026-01-16', 'Doctor Visit', 60, 'Healthcare', 'expense'),
  tx('2026-01-18', 'Restaurant – Date Night', 78.30, 'Food & Dining', 'expense'),
  tx('2026-01-20', 'Gas Station', 52, 'Transportation', 'expense'),
  tx('2026-01-25', 'Investment Dividend', 120, 'Investment', 'income'),
  tx('2026-01-28', 'Internet Bill', 65, 'Utilities', 'expense'),

  // February 2026
  tx('2026-02-01', 'Monthly Salary', 5200, 'Salary', 'income'),
  tx('2026-02-02', 'Rent Payment', 1400, 'Rent', 'expense'),
  tx('2026-02-04', 'Grocery Haul', 112.60, 'Food & Dining', 'expense'),
  tx('2026-02-06', 'Gym Membership', 45, 'Healthcare', 'expense'),
  tx('2026-02-08', 'Spotify + Apple Music', 19.98, 'Entertainment', 'expense'),
  tx('2026-02-10', 'Taxi to Airport', 38, 'Transportation', 'expense'),
  tx('2026-02-12', 'Winter Jacket', 189, 'Shopping', 'expense'),
  tx('2026-02-15', 'Freelance – Web Development', 1200, 'Freelance', 'income'),
  tx('2026-02-17', 'Valentine Dinner', 135, 'Food & Dining', 'expense'),
  tx('2026-02-20', 'Phone Bill', 55, 'Utilities', 'expense'),
  tx('2026-02-22', 'Movie Tickets', 32, 'Entertainment', 'expense'),
  tx('2026-02-25', 'Amazon Refund', 45, 'Refund', 'income'),
  tx('2026-02-28', 'Car Insurance', 165, 'Transportation', 'expense'),

  // March 2026
  tx('2026-03-01', 'Monthly Salary', 5400, 'Salary', 'income'),
  tx('2026-03-02', 'Rent Payment', 1400, 'Rent', 'expense'),
  tx('2026-03-04', 'Groceries', 98.20, 'Food & Dining', 'expense'),
  tx('2026-03-06', 'Electric + Water Bill', 130, 'Utilities', 'expense'),
  tx('2026-03-08', 'Concert Tickets', 85, 'Entertainment', 'expense'),
  tx('2026-03-10', 'Gas Fill-up', 48.50, 'Transportation', 'expense'),
  tx('2026-03-12', 'Freelance – UI Design', 900, 'Freelance', 'income'),
  tx('2026-03-14', 'New Headphones', 249, 'Shopping', 'expense'),
  tx('2026-03-16', 'Pharmacy', 35.80, 'Healthcare', 'expense'),
  tx('2026-03-18', 'Sushi Takeout', 42, 'Food & Dining', 'expense'),
  tx('2026-03-20', 'Investment Deposit', 500, 'Investment', 'income'),
  tx('2026-03-22', 'Uber Rides (Weekly)', 67, 'Transportation', 'expense'),
  tx('2026-03-25', 'Gaming Subscription', 14.99, 'Entertainment', 'expense'),
  tx('2026-03-28', 'Birthday Gift', 75, 'Shopping', 'expense'),
  tx('2026-03-30', 'Internet Bill', 65, 'Utilities', 'expense'),

  // April 2026 (partial)
  tx('2026-04-01', 'Monthly Salary', 5400, 'Salary', 'income'),
  tx('2026-04-02', 'Rent Payment', 1400, 'Rent', 'expense'),
  tx('2026-04-03', 'Grocery Store', 76.30, 'Food & Dining', 'expense'),
  tx('2026-04-04', 'Gym Renewal', 45, 'Healthcare', 'expense'),
  tx('2026-04-05', 'Bus Pass', 90, 'Transportation', 'expense'),
  tx('2026-04-06', 'Coffee & Pastry', 12.50, 'Food & Dining', 'expense'),
];

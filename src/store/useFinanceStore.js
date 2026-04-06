import { create } from 'zustand';
import { initialTransactions } from '../lib/mockData';

// Try to load persisted data from localStorage
function loadPersistedState() {
  try {
    const saved = localStorage.getItem('finvue-state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        transactions: parsed.transactions || initialTransactions,
        role: parsed.role || 'viewer',
        darkMode: parsed.darkMode ?? true,
      };
    }
  } catch {
    // ignore
  }
  return {
    transactions: initialTransactions,
    role: 'viewer',
    darkMode: true,
  };
}

const persisted = loadPersistedState();

const useFinanceStore = create((set, get) => ({
  // ── State ──
  transactions: persisted.transactions,
  role: persisted.role,        // 'viewer' | 'admin'
  darkMode: persisted.darkMode,

  // ── Actions ──
  setRole: (role) => {
    set({ role });
    persistState(get);
  },

  toggleDarkMode: () => {
    set((s) => ({ darkMode: !s.darkMode }));
    persistState(get);
  },

  addTransaction: (transaction) => {
    const id = Date.now();
    set((s) => ({
      transactions: [{ ...transaction, id }, ...s.transactions],
    }));
    persistState(get);
  },

  updateTransaction: (id, updates) => {
    set((s) => ({
      transactions: s.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    }));
    persistState(get);
  },

  deleteTransaction: (id) => {
    set((s) => ({
      transactions: s.transactions.filter((t) => t.id !== id),
    }));
    persistState(get);
  },
}));

function persistState(get) {
  try {
    const { transactions, role, darkMode } = get();
    localStorage.setItem(
      'finvue-state',
      JSON.stringify({ transactions, role, darkMode })
    );
  } catch {
    // ignore
  }
}

export default useFinanceStore;

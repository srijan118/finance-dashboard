import { useState, useEffect } from 'react';
import { X, Plus, Save } from 'lucide-react';
import useFinanceStore from '../../store/useFinanceStore';
import { CATEGORIES } from '../../lib/mockData';

const defaultForm = {
  date: new Date().toISOString().slice(0, 10),
  description: '',
  amount: '',
  category: 'Food & Dining',
  type: 'expense',
};

export default function TransactionModal({ open, onClose, editTransaction }) {
  const { addTransaction, updateTransaction } = useFinanceStore();
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  const isEditing = !!editTransaction;

  useEffect(() => {
    if (editTransaction) {
      setForm({
        date: editTransaction.date,
        description: editTransaction.description,
        amount: String(editTransaction.amount),
        category: editTransaction.category,
        type: editTransaction.type,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editTransaction, open]);

  if (!open) return null;

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = 'Date is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid amount';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      date: form.date,
      description: form.description.trim(),
      amount: Number(Number(form.amount).toFixed(2)),
      category: form.category,
      type: form.type,
    };

    if (isEditing) {
      updateTransaction(editTransaction.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  };

  const expenseCategories = ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Healthcare', 'Utilities', 'Rent', 'Other'];
  const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Refund', 'Other'];
  const availableCategories = form.type === 'expense' ? expenseCategories : incomeCategories;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Type Toggle */}
          <div className="modal-type-toggle">
            <button
              type="button"
              className={`modal-type-btn ${form.type === 'expense' ? 'modal-type-btn--expense' : ''}`}
              onClick={() => setForm({ ...form, type: 'expense', category: 'Food & Dining' })}
            >
              Expense
            </button>
            <button
              type="button"
              className={`modal-type-btn ${form.type === 'income' ? 'modal-type-btn--income' : ''}`}
              onClick={() => setForm({ ...form, type: 'income', category: 'Salary' })}
            >
              Income
            </button>
          </div>

          {/* Date */}
          <div className="modal-field">
            <label className="modal-label">Date</label>
            <input
              id="modal-date"
              type="date"
              className={`input ${errors.date ? 'input-error' : ''}`}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            {errors.date && <span className="modal-error">{errors.date}</span>}
          </div>

          {/* Description */}
          <div className="modal-field">
            <label className="modal-label">Description</label>
            <input
              id="modal-description"
              type="text"
              className={`input ${errors.description ? 'input-error' : ''}`}
              placeholder="e.g. Grocery shopping"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && <span className="modal-error">{errors.description}</span>}
          </div>

          {/* Amount */}
          <div className="modal-field">
            <label className="modal-label">Amount ($)</label>
            <input
              id="modal-amount"
              type="number"
              step="0.01"
              min="0"
              className={`input ${errors.amount ? 'input-error' : ''}`}
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
            {errors.amount && <span className="modal-error">{errors.amount}</span>}
          </div>

          {/* Category */}
          <div className="modal-field">
            <label className="modal-label">Category</label>
            <select
              id="modal-category"
              className="select"
              style={{ width: '100%' }}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORIES[cat]?.icon || '📦'} {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} id="modal-submit">
            {isEditing ? <><Save size={16} /> Update Transaction</> : <><Plus size={16} /> Add Transaction</>}
          </button>
        </form>

        <style>{`
          .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
          }
          .modal-title {
            font-size: 18px;
            font-weight: 700;
            color: var(--color-text);
            margin: 0;
          }
          .modal-close {
            width: 32px;
            height: 32px;
            border-radius: var(--radius-sm);
            border: none;
            background: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-text-muted);
            transition: all .15s;
          }
          .modal-close:hover {
            background: var(--color-surface-hover);
            color: var(--color-text);
          }
          .modal-form {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .modal-type-toggle {
            display: flex;
            gap: 0;
            background: var(--color-bg);
            border-radius: var(--radius-sm);
            border: 1px solid var(--color-border);
            overflow: hidden;
          }
          .modal-type-btn {
            flex: 1;
            padding: 10px;
            border: none;
            background: none;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            color: var(--color-text-muted);
            transition: all .15s;
            font-family: var(--font-sans);
          }
          .modal-type-btn--expense {
            background: var(--color-expense);
            color: #fff;
          }
          .modal-type-btn--income {
            background: var(--color-income);
            color: #fff;
          }
          .modal-field {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }
          .modal-label {
            font-size: 13px;
            font-weight: 600;
            color: var(--color-text-secondary);
          }
          .input-error {
            border-color: var(--color-expense) !important;
          }
          .modal-error {
            font-size: 12px;
            color: var(--color-expense);
          }
        `}</style>
      </div>
    </div>
  );
}

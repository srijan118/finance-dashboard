import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import useFinanceStore from '../../store/useFinanceStore';

export default function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions);

  const { totalIncome, totalExpense, balance, incomeChange, expenseChange } = useMemo(() => {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

    let totalIncome = 0, totalExpense = 0;
    let thisMonthIncome = 0, thisMonthExpense = 0;
    let lastMonthIncome = 0, lastMonthExpense = 0;

    transactions.forEach((t) => {
      const d = new Date(t.date);
      const m = d.getMonth();
      const y = d.getFullYear();

      if (t.type === 'income') {
        totalIncome += t.amount;
        if (m === thisMonth && y === thisYear) thisMonthIncome += t.amount;
        if (m === lastMonth && y === lastMonthYear) lastMonthIncome += t.amount;
      } else {
        totalExpense += t.amount;
        if (m === thisMonth && y === thisYear) thisMonthExpense += t.amount;
        if (m === lastMonth && y === lastMonthYear) lastMonthExpense += t.amount;
      }
    });

    const incomeChange = lastMonthIncome > 0
      ? ((thisMonthIncome - lastMonthIncome) / lastMonthIncome * 100).toFixed(1)
      : 0;
    const expenseChange = lastMonthExpense > 0
      ? ((thisMonthExpense - lastMonthExpense) / lastMonthExpense * 100).toFixed(1)
      : 0;

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      incomeChange: Number(incomeChange),
      expenseChange: Number(expenseChange),
    };
  }, [transactions]);

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: balance,
      icon: Wallet,
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      textColor: '#fff',
      change: null,
    },
    {
      id: 'income',
      label: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      gradient: 'linear-gradient(135deg, #10b981, #34d399)',
      textColor: '#fff',
      change: incomeChange,
    },
    {
      id: 'expenses',
      label: 'Total Expenses',
      value: totalExpense,
      icon: TrendingDown,
      gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
      textColor: '#fff',
      change: expenseChange,
    },
  ];

  return (
    <div className="summary-cards stagger">
      {cards.map((card) => (
        <div key={card.id} className="summary-card animate-fade-in" id={`card-${card.id}`}>
          <div className="summary-card-icon" style={{ background: card.gradient }}>
            <card.icon size={22} color="#fff" />
          </div>
          <div className="summary-card-info">
            <span className="summary-card-label">{card.label}</span>
            <span className="summary-card-value">
              ${Math.abs(card.value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            {card.change !== null && (
              <span className={`summary-card-change ${card.change >= 0 ? 'positive' : 'negative'}`}>
                {card.change >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {Math.abs(card.change)}% vs last month
              </span>
            )}
          </div>
        </div>
      ))}

      <style>{`
        .summary-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }
        .summary-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 22px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          box-shadow: var(--shadow-sm);
          transition: box-shadow .2s ease, transform .2s ease;
        }
        .summary-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
        .summary-card-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .summary-card-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .summary-card-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .summary-card-value {
          font-size: 26px;
          font-weight: 700;
          color: var(--color-text);
          letter-spacing: -0.02em;
        }
        .summary-card-change {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          font-size: 12px;
          font-weight: 600;
        }
        .summary-card-change.positive {
          color: var(--color-income);
        }
        .summary-card-change.negative {
          color: var(--color-expense);
        }
      `}</style>
    </div>
  );
}

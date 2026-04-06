import { useMemo } from 'react';
import {
  TrendingUp, TrendingDown, AlertTriangle, Award, Target, PiggyBank,
  BarChart3, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import useFinanceStore from '../../store/useFinanceStore';
import { CATEGORIES } from '../../lib/mockData';

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-sm)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
      fontSize: 13,
    }}>
      <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-text)' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ margin: '4px 0 0', color: p.fill, fontWeight: 500 }}>
          ${p.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
      ))}
    </div>
  );
};

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

    // Category spending
    const categorySpending = {};
    let totalExpense = 0;
    let thisMonthExpense = 0;
    let lastMonthExpense = 0;
    let thisMonthIncome = 0;
    let lastMonthIncome = 0;
    let largestTransaction = { amount: 0 };

    // Monthly breakdown for bar chart
    const monthlyData = {};

    transactions.forEach((t) => {
      const d = new Date(t.date);
      const m = d.getMonth();
      const y = d.getFullYear();
      const monthKey = `${y}-${String(m + 1).padStart(2, '0')}`;
      const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthNames[m], income: 0, expense: 0 };
      }

      if (t.type === 'expense') {
        categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
        totalExpense += t.amount;
        monthlyData[monthKey].expense += t.amount;
        if (m === thisMonth && y === thisYear) thisMonthExpense += t.amount;
        if (m === lastMonth && y === lastMonthYear) lastMonthExpense += t.amount;
        if (t.amount > largestTransaction.amount) largestTransaction = t;
      } else {
        monthlyData[monthKey].income += t.amount;
        if (m === thisMonth && y === thisYear) thisMonthIncome += t.amount;
        if (m === lastMonth && y === lastMonthYear) lastMonthIncome += t.amount;
      }
    });

    // Highest spending category
    const sortedCategories = Object.entries(categorySpending)
      .sort((a, b) => b[1] - a[1]);
    const highestCategory = sortedCategories[0];
    const lowestCategory = sortedCategories[sortedCategories.length - 1];

    // Monthly comparison
    const monthlyChange = lastMonthExpense > 0
      ? ((thisMonthExpense - lastMonthExpense) / lastMonthExpense * 100).toFixed(1)
      : 0;

    // Savings rate
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const savingsRate = totalIncome > 0
      ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1)
      : 0;

    // Bar chart data
    const barData = Object.keys(monthlyData)
      .sort()
      .map((key) => ({
        ...monthlyData[key],
        expense: Math.round(monthlyData[key].expense * 100) / 100,
        income: Math.round(monthlyData[key].income * 100) / 100,
      }));

    // Top 5 categories for ranking
    const topCategories = sortedCategories.slice(0, 5).map(([name, amount]) => ({
      name,
      amount: Math.round(amount * 100) / 100,
      percent: totalExpense > 0 ? (amount / totalExpense * 100).toFixed(1) : 0,
      icon: CATEGORIES[name]?.icon || '📦',
    }));

    return {
      highestCategory,
      lowestCategory,
      monthlyChange: Number(monthlyChange),
      thisMonthExpense,
      lastMonthExpense,
      savingsRate: Number(savingsRate),
      largestTransaction,
      barData,
      topCategories,
      avgTransaction: totalExpense / transactions.filter(t => t.type === 'expense').length,
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="card-static" style={{ padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>
        <PiggyBank size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
        <p>No data available for insights</p>
      </div>
    );
  }

  return (
    <div className="insights-page">
      {/* Insight Cards */}
      <div className="insight-cards stagger">
        <div className="insight-card animate-fade-in" id="insight-highest-category">
          <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}>
            <Award size={20} color="#fff" />
          </div>
          <div className="insight-body">
            <span className="insight-label">Highest Spending Category</span>
            <span className="insight-value">
              {CATEGORIES[insights.highestCategory[0]]?.icon} {insights.highestCategory[0]}
            </span>
            <span className="insight-detail">
              ${insights.highestCategory[1].toLocaleString('en-US', { minimumFractionDigits: 2 })} total
            </span>
          </div>
        </div>

        <div className="insight-card animate-fade-in" id="insight-monthly-comparison">
          <div className="insight-icon" style={{
            background: insights.monthlyChange <= 0
              ? 'linear-gradient(135deg, #10b981, #34d399)'
              : 'linear-gradient(135deg, #ef4444, #f87171)',
          }}>
            {insights.monthlyChange <= 0 ? <TrendingDown size={20} color="#fff" /> : <TrendingUp size={20} color="#fff" />}
          </div>
          <div className="insight-body">
            <span className="insight-label">Monthly Expense Change</span>
            <span className="insight-value" style={{
              color: insights.monthlyChange <= 0 ? 'var(--color-income)' : 'var(--color-expense)',
            }}>
              {insights.monthlyChange <= 0 ? '↓' : '↑'} {Math.abs(insights.monthlyChange)}%
            </span>
            <span className="insight-detail">
              {insights.monthlyChange <= 0 ? 'Spending decreased' : 'Spending increased'} vs last month
            </span>
          </div>
        </div>

        <div className="insight-card animate-fade-in" id="insight-savings-rate">
          <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>
            <PiggyBank size={20} color="#fff" />
          </div>
          <div className="insight-body">
            <span className="insight-label">Savings Rate</span>
            <span className="insight-value">{insights.savingsRate}%</span>
            <span className="insight-detail">
              Of total income saved
            </span>
          </div>
        </div>

        <div className="insight-card animate-fade-in" id="insight-largest-transaction">
          <div className="insight-icon" style={{ background: 'linear-gradient(135deg, #ec4899, #f472b6)' }}>
            <AlertTriangle size={20} color="#fff" />
          </div>
          <div className="insight-body">
            <span className="insight-label">Largest Expense</span>
            <span className="insight-value">
              ${insights.largestTransaction.amount?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="insight-detail">
              {insights.largestTransaction.description}
            </span>
          </div>
        </div>
      </div>

      {/* Monthly Comparison Bar Chart */}
      <div className="insights-charts">
        <div className="card-static" style={{ padding: '20px' }} id="monthly-comparison-chart">
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', margin: '0 0 16px' }}>
            <BarChart3 size={16} style={{ marginRight: 6, verticalAlign: -2 }} />
            Monthly Income vs Expenses
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={insights.barData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} tickFormatter={(v) => `$${(v/1000).toFixed(1)}k`} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={40} name="Income" />
              <Bar dataKey="expense" fill="#ef4444" radius={[6, 6, 0, 0]} maxBarSize={40} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Ranking */}
        <div className="card-static" style={{ padding: '20px' }} id="category-ranking">
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', margin: '0 0 16px' }}>
            <Target size={16} style={{ marginRight: 6, verticalAlign: -2 }} />
            Top Spending Categories
          </h3>
          <div className="category-ranking-list">
            {insights.topCategories.map((cat, i) => (
              <div key={cat.name} className="category-rank-item">
                <div className="category-rank-left">
                  <span className="category-rank-number">#{i + 1}</span>
                  <span className="category-rank-icon">{cat.icon}</span>
                  <div>
                    <span className="category-rank-name">{cat.name}</span>
                    <span className="category-rank-percent">{cat.percent}% of expenses</span>
                  </div>
                </div>
                <span className="category-rank-amount">
                  ${cat.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .insights-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .insight-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 16px;
        }
        .insight-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 20px;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          box-shadow: var(--shadow-sm);
          transition: box-shadow .2s, transform .2s;
        }
        .insight-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
        .insight-icon {
          width: 42px;
          height: 42px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .insight-body {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .insight-label {
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .insight-value {
          font-size: 20px;
          font-weight: 700;
          color: var(--color-text);
        }
        .insight-detail {
          font-size: 12px;
          color: var(--color-text-secondary);
        }
        .insights-charts {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
        }
        .category-ranking-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .category-rank-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          background: var(--color-bg);
          transition: background .15s;
        }
        .category-rank-item:hover {
          background: var(--color-surface-hover);
        }
        .category-rank-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .category-rank-number {
          font-size: 13px;
          font-weight: 700;
          color: var(--color-primary);
          min-width: 24px;
        }
        .category-rank-icon {
          font-size: 18px;
        }
        .category-rank-name {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--color-text);
        }
        .category-rank-percent {
          display: block;
          font-size: 11px;
          color: var(--color-text-muted);
        }
        .category-rank-amount {
          font-size: 14px;
          font-weight: 600;
          color: var(--color-text);
        }
        @media (max-width: 900px) {
          .insights-charts {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import useFinanceStore from '../../store/useFinanceStore';
import { CATEGORIES } from '../../lib/mockData';

const CHART_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
  '#06b6d4', '#10b981', '#ef4444', '#f97316',
  '#14b8a6', '#a855f7',
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, percent } = payload[0].payload;
  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-sm)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
      fontSize: 13,
    }}>
      <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-text)' }}>{name}</p>
      <p style={{ margin: '4px 0 0', color: 'var(--color-text-secondary)' }}>
        ${value.toLocaleString('en-US', { minimumFractionDigits: 2 })} ({(percent * 100).toFixed(1)}%)
      </p>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

export default function SpendingBreakdownChart() {
  const transactions = useFinanceStore((s) => s.transactions);

  const data = useMemo(() => {
    const categoryTotals = {};
    let total = 0;
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        total += t.amount;
      }
    });

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({
        name,
        value: Math.round(value * 100) / 100,
        percent: total > 0 ? value / total : 0,
        icon: CATEGORIES[name]?.icon || '📦',
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  return (
    <div className="card-static" style={{ padding: '20px' }} id="spending-breakdown-chart">
      <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', margin: '0 0 16px' }}>
        Spending Breakdown
      </h3>
      {data.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--color-text-muted)' }}>
          No expenses to display
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                    stroke="var(--color-surface)"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', justifyContent: 'center' }}>
            {data.map((item, i) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-text-secondary)' }}>
                <div style={{
                  width: 10, height: 10, borderRadius: 3,
                  background: CHART_COLORS[i % CHART_COLORS.length],
                  flexShrink: 0,
                }} />
                <span>{item.icon} {item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

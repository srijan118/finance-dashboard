import { useState, useEffect } from 'react';
import { Plus, Download } from 'lucide-react';
import useFinanceStore from './store/useFinanceStore';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import SummaryCards from './components/dashboard/SummaryCards';
import BalanceTrendChart from './components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from './components/dashboard/SpendingBreakdownChart';
import Insights from './components/dashboard/Insights';
import TransactionTable from './components/transactions/TransactionTable';
import TransactionModal from './components/transactions/TransactionModal';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights',
};

function App() {
  const { darkMode, role, transactions } = useFinanceStore();
  const [activePage, setActivePage] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  // Apply dark mode class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const isAdmin = role === 'admin';

  const handleEdit = (transaction) => {
    setEditTransaction(transaction);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditTransaction(null);
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map((t) => [
      t.date, t.description, t.category, t.type, t.amount,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finvue-transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />

      <main className="app-main">
        <Header title={PAGE_TITLES[activePage]} />

        <div className="app-content">
          {/* ── Dashboard Page ── */}
          {activePage === 'dashboard' && (
            <div className="page-dashboard animate-fade-in">
              <SummaryCards />

              <div className="dashboard-charts">
                <BalanceTrendChart />
                <SpendingBreakdownChart />
              </div>

              {/* Recent Transactions Preview */}
              <div className="card-static" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', margin: 0 }}>
                    Recent Transactions
                  </h3>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setActivePage('transactions')}
                    style={{ fontSize: 13 }}
                  >
                    View All
                  </button>
                </div>
                <div style={{ overflow: 'auto' }}>
                  <table className="mini-table">
                    <tbody>
                      {transactions.slice(0, 5).map((t) => (
                        <tr key={t.id}>
                          <td style={{ color: 'var(--color-text-secondary)', fontSize: 13, padding: '8px 12px', whiteSpace: 'nowrap' }}>
                            {new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </td>
                          <td style={{ padding: '8px 12px', fontWeight: 500, fontSize: 14 }}>{t.description}</td>
                          <td style={{ padding: '8px 12px', fontSize: 13, color: 'var(--color-text-muted)' }}>{t.category}</td>
                          <td style={{
                            padding: '8px 12px',
                            textAlign: 'right',
                            fontWeight: 600,
                            fontSize: 14,
                            fontVariantNumeric: 'tabular-nums',
                            color: t.type === 'income' ? 'var(--color-income)' : 'var(--color-expense)',
                          }}>
                            {t.type === 'income' ? '+' : '−'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── Transactions Page ── */}
          {activePage === 'transactions' && (
            <div className="page-transactions animate-fade-in">
              <div className="page-actions">
                {isAdmin && (
                  <button
                    className="btn btn-primary"
                    onClick={() => { setEditTransaction(null); setModalOpen(true); }}
                    id="add-transaction-btn"
                  >
                    <Plus size={16} /> New Transaction
                  </button>
                )}
                <button className="btn btn-ghost" onClick={handleExportCSV} id="export-csv-btn">
                  <Download size={16} /> Export CSV
                </button>
              </div>
              <TransactionTable onEdit={handleEdit} />
            </div>
          )}

          {/* ── Insights Page ── */}
          {activePage === 'insights' && (
            <div className="page-insights animate-fade-in">
              <Insights />
            </div>
          )}
        </div>
      </main>

      {/* Transaction Modal */}
      <TransactionModal
        open={modalOpen}
        onClose={handleCloseModal}
        editTransaction={editTransaction}
      />

      <style>{`
        .app-layout {
          display: flex;
          min-height: 100vh;
        }
        .app-main {
          flex: 1;
          margin-left: 240px;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          transition: margin-left .25s ease;
        }
        .app-content {
          flex: 1;
          padding: 24px 28px;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
        }
        .page-dashboard {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .dashboard-charts {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
        }
        .page-transactions {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .page-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .page-insights {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .mini-table {
          width: 100%;
          border-collapse: collapse;
        }
        .mini-table tr {
          border-bottom: 1px solid var(--color-border);
          transition: background .15s;
        }
        .mini-table tr:last-child {
          border-bottom: none;
        }
        .mini-table tr:hover {
          background: var(--color-surface-hover);
        }
        @media (max-width: 1024px) {
          .dashboard-charts {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .app-main {
            margin-left: 0;
          }
          .app-content {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;

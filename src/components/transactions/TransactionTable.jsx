import { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, Trash2, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import useFinanceStore from '../../store/useFinanceStore';
import { CATEGORIES } from '../../lib/mockData';

const PAGE_SIZE = 10;

export default function TransactionTable({ onEdit }) {
  const { transactions, role, deleteTransaction } = useFinanceStore();
  const isAdmin = role === 'admin';

  // Filters & sorting
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map((t) => t.category));
    return Array.from(cats).sort();
  }, [transactions]);

  const filtered = useMemo(() => {
    let result = [...transactions];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter((t) => t.type === typeFilter);
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter((t) => t.category === categoryFilter);
    }

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortField === 'amount') cmp = a.amount - b.amount;
      else if (sortField === 'category') cmp = a.category.localeCompare(b.category);
      else if (sortField === 'description') cmp = a.description.localeCompare(b.description);
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, search, typeFilter, categoryFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Reset page when filters change
  useMemo(() => setPage(0), [search, typeFilter, categoryFilter]);

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const SortIcon = ({ field }) => (
    <ArrowUpDown
      size={13}
      style={{
        opacity: sortField === field ? 1 : 0.3,
        verticalAlign: -2,
        marginLeft: 3,
      }}
    />
  );

  return (
    <div className="transactions-section">
      {/* Toolbar */}
      <div className="tx-toolbar">
        <div className="tx-search-wrap">
          <Search size={16} className="tx-search-icon" />
          <input
            id="tx-search"
            className="input tx-search"
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tx-filters">
          <select
            id="tx-type-filter"
            className="select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            id="tx-category-filter"
            className="select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="tx-table-wrap card-static">
        {filtered.length === 0 ? (
          <div className="tx-empty">
            <Filter size={40} style={{ opacity: 0.25, marginBottom: 12 }} />
            <p>No transactions match your filters</p>
            <button
              className="btn btn-ghost"
              style={{ marginTop: 8 }}
              onClick={() => { setSearch(''); setTypeFilter('all'); setCategoryFilter('all'); }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="tx-table-scroll">
              <table className="tx-table">
                <thead>
                  <tr>
                    <th onClick={() => toggleSort('date')} style={{ cursor: 'pointer' }}>
                      Date <SortIcon field="date" />
                    </th>
                    <th onClick={() => toggleSort('description')} style={{ cursor: 'pointer' }}>
                      Description <SortIcon field="description" />
                    </th>
                    <th onClick={() => toggleSort('category')} style={{ cursor: 'pointer' }}>
                      Category <SortIcon field="category" />
                    </th>
                    <th>Type</th>
                    <th onClick={() => toggleSort('amount')} style={{ cursor: 'pointer', textAlign: 'right' }}>
                      Amount <SortIcon field="amount" />
                    </th>
                    {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((t) => (
                    <tr key={t.id} className="tx-row">
                      <td className="tx-date">{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                      <td className="tx-desc">{t.description}</td>
                      <td>
                        <span className="tx-category">
                          {CATEGORIES[t.category]?.icon || '📦'} {t.category}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${t.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                          {t.type === 'income' ? '+ Income' : '− Expense'}
                        </span>
                      </td>
                      <td className={`tx-amount ${t.type === 'income' ? 'tx-income' : 'tx-expense'}`}>
                        {t.type === 'income' ? '+' : '−'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      {isAdmin && (
                        <td className="tx-actions">
                          <button
                            className="tx-action-btn"
                            onClick={() => onEdit(t)}
                            title="Edit"
                            aria-label="Edit transaction"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            className="tx-action-btn tx-action-delete"
                            onClick={() => {
                              if (confirm('Delete this transaction?')) {
                                deleteTransaction(t.id);
                              }
                            }}
                            title="Delete"
                            aria-label="Delete transaction"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="tx-pagination">
              <span className="tx-pagination-info">
                Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
              </span>
              <div className="tx-pagination-btns">
                <button
                  className="btn btn-ghost"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i;
                  } else if (page < 3) {
                    pageNum = i;
                  } else if (page > totalPages - 4) {
                    pageNum = totalPages - 5 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      className={`btn ${pageNum === page ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => setPage(pageNum)}
                      style={{ minWidth: 36, padding: '6px 10px', fontSize: 13 }}
                    >
                      {pageNum + 1}
                    </button>
                  );
                })}
                <button
                  className="btn btn-ghost"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage(page + 1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <style>{`
        .transactions-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .tx-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }
        .tx-search-wrap {
          position: relative;
          flex: 1;
          min-width: 200px;
        }
        .tx-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
        }
        .tx-search {
          padding-left: 36px;
        }
        .tx-filters {
          display: flex;
          gap: 8px;
        }
        .tx-table-wrap {
          overflow: hidden;
        }
        .tx-table-scroll {
          overflow-x: auto;
        }
        .tx-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .tx-table th {
          text-align: left;
          padding: 12px 16px;
          font-size: 12px;
          font-weight: 600;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          border-bottom: 1px solid var(--color-border);
          background: var(--color-bg);
          white-space: nowrap;
          user-select: none;
        }
        .tx-table td {
          padding: 12px 16px;
          border-bottom: 1px solid var(--color-border);
          color: var(--color-text);
          white-space: nowrap;
        }
        .tx-row {
          transition: background .15s ease;
        }
        .tx-row:hover {
          background: var(--color-surface-hover);
        }
        .tx-date {
          color: var(--color-text-secondary);
          font-size: 13px;
        }
        .tx-desc {
          font-weight: 500;
          max-width: 260px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .tx-category {
          font-size: 13px;
          color: var(--color-text-secondary);
        }
        .tx-amount {
          text-align: right;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .tx-income { color: var(--color-income); }
        .tx-expense { color: var(--color-expense); }
        .tx-actions {
          text-align: center;
          display: flex;
          gap: 4px;
          justify-content: center;
        }
        .tx-action-btn {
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
        .tx-action-btn:hover {
          background: var(--color-surface-hover);
          color: var(--color-primary);
        }
        .tx-action-delete:hover {
          color: var(--color-expense);
          background: var(--color-expense-bg);
        }
        .tx-empty {
          text-align: center;
          padding: 48px 24px;
          color: var(--color-text-muted);
        }
        .tx-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-top: 1px solid var(--color-border);
        }
        .tx-pagination-info {
          font-size: 13px;
          color: var(--color-text-muted);
        }
        .tx-pagination-btns {
          display: flex;
          gap: 4px;
        }
        .tx-pagination-btns .btn {
          padding: 6px 10px;
          font-size: 13px;
        }
        @media (max-width: 768px) {
          .tx-filters {
            width: 100%;
          }
          .tx-filters .select {
            flex: 1;
          }
          .tx-pagination {
            flex-direction: column;
            gap: 8px;
          }
        }
      `}</style>
    </div>
  );
}

import { Sun, Moon, Shield, Eye } from 'lucide-react';
import useFinanceStore from '../../store/useFinanceStore';

export default function Header({ title }) {
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();

  return (
    <header className="app-header">
      <div className="header-left">
        <h1 className="header-title">{title}</h1>
      </div>

      <div className="header-right">
        {/* Role Switcher */}
        <div className="role-switcher" id="role-switcher">
          <button
            className={`role-option ${role === 'viewer' ? 'role-option--active' : ''}`}
            onClick={() => setRole('viewer')}
            id="role-viewer-btn"
          >
            <Eye size={14} />
            <span>Viewer</span>
          </button>
          <button
            className={`role-option ${role === 'admin' ? 'role-option--active' : ''}`}
            onClick={() => setRole('admin')}
            id="role-admin-btn"
          >
            <Shield size={14} />
            <span>Admin</span>
          </button>
        </div>

        {/* Dark mode toggle */}
        <button
          className="theme-toggle"
          onClick={toggleDarkMode}
          id="theme-toggle"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <style>{`
        .app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 28px;
          border-bottom: 1px solid var(--color-border);
          background: var(--color-surface);
          position: sticky;
          top: 0;
          z-index: 40;
          backdrop-filter: blur(12px);
          gap: 16px;
        }
        .header-title {
          font-size: 22px;
          font-weight: 700;
          color: var(--color-text);
          margin: 0;
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .role-switcher {
          display: flex;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }
        .role-option {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border: none;
          background: none;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text-muted);
          transition: all .15s ease;
          font-family: var(--font-sans);
        }
        .role-option:hover {
          color: var(--color-text-secondary);
        }
        .role-option--active {
          background: var(--color-primary);
          color: #fff;
        }
        .role-option--active:hover {
          color: #fff;
        }
        .theme-toggle {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
          background: var(--color-bg);
          color: var(--color-text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all .2s ease;
        }
        .theme-toggle:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          background: var(--color-primary-bg);
        }
        @media (max-width: 768px) {
          .app-header {
            padding: 14px 16px 14px 56px;
          }
          .header-title {
            font-size: 18px;
          }
          .role-option span {
            display: none;
          }
          .role-option {
            padding: 7px 10px;
          }
        }
      `}</style>
    </header>
  );
}

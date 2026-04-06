# FinVue — Finance Dashboard

A modern, responsive, and interactive personal finance dashboard built with React. Track your income, expenses, and spending patterns through beautiful visualizations and intuitive navigation.

![Dashboard Preview](https://img.shields.io/badge/Status-Complete-brightgreen) ![React](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06b6d4)

---

## ✨ Features

### Core
- **Dashboard Overview** — Summary cards (Balance, Income, Expenses) with month-over-month change indicators
- **Balance Trend Chart** — Area chart visualizing income vs expenses over time (Recharts)
- **Spending Breakdown** — Interactive donut chart showing expense distribution by category
- **Transactions Table** — Full-featured data table with search, filtering, sorting, and pagination
- **Insights Page** — Highest spending category, monthly comparison, savings rate, largest expense, category ranking bar chart
- **Role-Based UI (RBAC)** — Toggle between Viewer (read-only) and Admin (add/edit/delete transactions) via header controls

### Enhancements
- 🌙 **Dark / Light Mode** — Seamless theme switching with CSS variables
- 💾 **Data Persistence** — All state (transactions, role, theme) persisted to localStorage
- 📥 **CSV Export** — Export all transactions to CSV from the Transactions page
- ✨ **Micro-Animations** — Fade-in effects, hover transitions, staggered card reveals
- 📱 **Fully Responsive** — Mobile sidebar drawer, adaptive grid layouts, touch-friendly controls
- 🎨 **Premium Design** — Custom design system with curated color palette, Inter typography, glassmorphism elements

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Bundler | Vite 5 |
| Styling | Tailwind CSS 3 + CSS Custom Properties |
| Charts | Recharts |
| State Management | Zustand |
| Icons | Lucide React |
| Date Formatting | date-fns |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd finance-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
finance-dashboard/
├── index.html                    # Entry HTML with SEO meta tags
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── package.json
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Main app with page routing
    ├── index.css                 # Design system (tokens, utilities, animations)
    ├── store/
    │   └── useFinanceStore.js    # Zustand store (transactions, role, theme)
    ├── lib/
    │   └── mockData.js           # Mock transaction data & category metadata
    └── components/
        ├── layout/
        │   ├── Sidebar.jsx       # Collapsible sidebar navigation
        │   └── Header.jsx        # Top header with role & theme controls
        ├── dashboard/
        │   ├── SummaryCards.jsx   # Balance / Income / Expenses cards
        │   ├── BalanceTrendChart.jsx    # Area chart (income vs expenses)
        │   ├── SpendingBreakdownChart.jsx # Donut chart (by category)
        │   └── Insights.jsx      # Data insights & analysis page
        └── transactions/
            ├── TransactionTable.jsx   # Searchable, sortable data table
            └── TransactionModal.jsx   # Add/Edit transaction form
```

---

## 🧠 Approach & Design Decisions

### State Management
I chose **Zustand** for its minimal boilerplate and excellent developer experience. The store holds three pieces of state:
- `transactions` — Array of transaction records
- `role` — Current user role (`viewer` | `admin`)
- `darkMode` — Theme preference

All state changes automatically persist to `localStorage`, so users never lose their data on refresh.

### Design System
Instead of relying purely on Tailwind utility classes, I created a **CSS custom property-based design system** in `index.css`. This provides:
- Consistent theming (light/dark) by swapping variable values
- Reusable utility classes (`.card`, `.btn`, `.badge`, `.input`, `.select`)
- Smooth transitions between themes via CSS `transition` on custom properties

### Role-Based UI
The RBAC simulation works through a simple state toggle:
- **Viewer**: Can see all data, charts, and insights. Cannot modify transactions.
- **Admin**: Additionally gets "New Transaction" button, edit (pencil) and delete (trash) icons on each row, and the transaction creation/editing modal.

### Charts
Used **Recharts** for the three chart types:
- **AreaChart** — Shows income vs expenses trend with gradient fills
- **PieChart** — Donut chart with inner radius for spending breakdown
- **BarChart** — Monthly comparison (Income vs Expenses) on the Insights page

### Responsive Design
- **Desktop**: Full sidebar + spacious grid layouts
- **Tablet**: Single-column charts, adaptive card grids
- **Mobile**: Sidebar becomes a slide-out drawer with hamburger menu, compact layouts

---

## 📋 Feature Checklist

| Requirement | Status |
|------------|--------|
| Summary Cards (Balance, Income, Expenses) | ✅ |
| Time-based visualization (Balance Trend) | ✅ |
| Categorical visualization (Spending Breakdown) | ✅ |
| Transaction list with Date, Amount, Category, Type | ✅ |
| Filtering (by type, category) | ✅ |
| Search | ✅ |
| Sorting (date, amount, category, description) | ✅ |
| Role-based UI (Viewer/Admin toggle) | ✅ |
| Insights (highest category, monthly comparison, etc.) | ✅ |
| State management (Zustand) | ✅ |
| Clean, readable design | ✅ |
| Responsive across screen sizes | ✅ |
| Empty/no-data state handling | ✅ |
| Dark mode | ✅ |
| Data persistence (localStorage) | ✅ |
| Animations & transitions | ✅ |
| Export functionality (CSV) | ✅ |
| Pagination | ✅ |

---

## 📝 License

This project was built for evaluation purposes.

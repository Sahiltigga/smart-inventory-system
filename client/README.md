# Smart Inventory Analytics System (Frontend)

**A Modern Enterprise Inventory Management & Real-Time Analytics Platform**  
*College Final-Year MCA Capstone Project*

---

## 🌟 Project Overview

The **Smart Inventory Analytics System** is a business-grade SaaS application engineered for small and medium-sized enterprises (SMEs) to streamline product warehousing, vendor procurement, stock-keeping unit (SKU) monitoring, order billing, and predictive replenishment.

Unlike generic e-commerce applications, this system is built specifically around **inventory velocity, supply chain visibility, financial margin tracking, and AI/ML-driven demand forecasting**.

---

## 🛠️ Technology Stack

- **Core**: React 18 (Hooks, Context API, Modular Architecture)
- **Routing**: React Router v6 (Nested Protected Routes & Auth Guards)
- **Data Visualization**: Recharts (Area, Line, Bar, and Donut Charts)
- **Networking & API**: Axios (Centralized interceptors, JWT support, mock fallbacks)
- **Icons**: Lucide React
- **Styling**: Vanilla CSS Design System (Clean SaaS tokens, Inter typography, 100% responsive)
- **Build Tool**: Vite 6

---

## 📁 Directory Structure

```text
smart-inventory-system/
└── client/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Sidebar.jsx           # Fixed desktop navigation + active route indicators
    │   │   │   ├── Header.jsx            # Search, notification alerts & user dropdown
    │   │   │   ├── PageContainer.jsx     # Responsive layout shell & drawer coordinator
    │   │   │   └── MobileSidebar.jsx     # Slide-out drawer for tablets & mobile
    │   │   ├── common/
    │   │   │   ├── Button.jsx            # Standard button with loading spinners & variants
    │   │   │   ├── Modal.jsx             # Accessible modal dialogue
    │   │   │   ├── Loading.jsx           # Animated loading feedback
    │   │   │   ├── EmptyState.jsx        # Clean zero-data empty feedback
    │   │   │   ├── StatusBadge.jsx       # Health badges (Healthy, Low Stock, Critical)
    │   │   │   └── ConfirmDialog.jsx     # Deletion & irreversible action confirms
    │   │   ├── dashboard/
    │   │   │   ├── StatCard.jsx          # KPI cards with delta trends
    │   │   │   ├── SalesChart.jsx        # 7-day revenue trend Area chart
    │   │   │   ├── InventoryChart.jsx    # Stock status Donut chart
    │   │   │   ├── CategoryChart.jsx     # Category breakdown Bar chart
    │   │   │   ├── LowStockTable.jsx     # Critical reorder quick table
    │   │   │   ├── RecentActivity.jsx    # Audit trail & activity logs
    │   │   │   └── ReorderRecommendation.jsx # ML predictive order suggestions
    │   │   ├── products/
    │   │   │   ├── ProductTable.jsx      # Interactive catalog table with details modal
    │   │   │   ├── ProductForm.jsx       # Validation-driven add/edit form
    │   │   │   └── ProductCard.jsx       # Responsive grid card view
    │   │   ├── suppliers/
    │   │   │   ├── SupplierTable.jsx     # Vendor management table
    │   │   │   ├── SupplierForm.jsx      # Vendor contact registration form
    │   │   │   └── SupplierCard.jsx      # Card view for suppliers
    │   │   ├── inventory/
    │   │   │   ├── InventoryTable.jsx    # Master stock & capacity ratios
    │   │   │   ├── InventoryStatus.jsx   # Top-level health cards
    │   │   │   └── InventoryMovement.jsx # Inbound/Outbound movement audit ledger
    │   │   └── analytics/
    │   │       ├── AnalyticsCard.jsx     # Analytics metric tiles
    │   │       ├── RevenueChart.jsx      # Revenue vs Cost vs Profit margins
    │   │       ├── SalesTrendChart.jsx   # Daily order & volume lines
    │   │       ├── ProductPerformance.jsx# Top-selling vs Slow-moving SKUs
    │   │       └── SupplierPerformance.jsx # Vendor SLA & delivery scores
    │   ├── pages/
    │   │   ├── Login.jsx                 # Split-screen auth with demo auto-fill
    │   │   ├── Dashboard.jsx             # Main executive analytics cockpit
    │   │   ├── Products.jsx              # Product catalog manager
    │   │   ├── AddProduct.jsx            # New SKU creator
    │   │   ├── EditProduct.jsx           # SKU editor
    │   │   ├── Suppliers.jsx             # Vendor manager
    │   │   ├── Inventory.jsx             # Stock monitoring & ledger
    │   │   ├── Purchases.jsx             # Procurement & stock replenishment
    │   │   ├── Sales.jsx                 # Invoicing & automatic stock deduction
    │   │   ├── Analytics.jsx             # Deep business insights
    │   │   ├── Alerts.jsx                # Threshold & stockout notifications
    │   │   ├── Reports.jsx               # Export & audit reporting center
    │   │   └── NotFound.jsx              # 404 handler
    │   ├── services/
    │   │   ├── api.js                    # Axios instance & interceptors
    │   │   ├── productService.js         # Products service with stateful mock engine
    │   │   ├── supplierService.js        # Supplier service
    │   │   ├── inventoryService.js       # Stock metrics & movement logging
    │   │   ├── purchaseService.js        # PO handling + automatic stock replenishment
    │   │   ├── salesService.js           # Sales handling + stock deduction validation
    │   │   ├── analyticsService.js       # Aggregated KPIs and ML recommendation engine
    │   │   └── socketService.js          # Real-time WebSocket / Socket.IO integration layer
    │   ├── hooks/
    │   │   ├── useProducts.js            # Product state hook
    │   │   ├── useInventory.js           # Stock status hook
    │   │   ├── useAnalytics.js           # Analytics metrics hook
    │   │   └── useRealtime.js            # Live Socket.IO subscriber hook
    │   ├── context/
    │   │   └── AuthContext.jsx           # Session management & demo auth
    │   ├── utils/
    │   │   ├── formatCurrency.js         # INR (₹) and Indian numbering formatters
    │   │   ├── formatDate.js             # Local date & relative time formatters
    │   │   └── constants.js              # Categories, statuses, and config
    │   ├── data/
    │   │   └── mockData.js               # 20+ realistic Indian business products, vendors, sales
    │   ├── App.jsx                       # Main application & routing table
    │   ├── main.jsx                      # Entrypoint
    │   └── index.css                     # Design tokens, variables & typography
    ├── package.json
    ├── vite.config.js
    └── README.md
```

---

## 🚀 Installation & Running

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
```

---

## 🔑 Demo Login Credentials

The authentication layer comes preloaded with administrative credentials:

- **Email**: `admin@example.com`
- **Password**: `admin123`
- *(Or click the **Auto-fill** button directly on the login screen).*

---

## 🗺️ Application Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/login` | Authentication | Split branding & credentials form |
| `/dashboard` | Main Overview | Top KPIs, Sales Line Chart, Stock Health Donut, Category Bar Chart, Smart Reorder Recommendations |
| `/products` | Products Catalog | Search, category & status filters, table/grid views, stock levels |
| `/products/add` | Add Product | SKU generation, reorder thresholds, supplier assignment |
| `/products/edit/:id`| Edit Product | Modify existing catalog records |
| `/suppliers` | Suppliers | Vendor directory, phone/email, procurement history, add/edit vendor modal |
| `/inventory` | Inventory & Movements | Current stock levels, storage capacity ratios, Stock Movement Audit Trail (Purchase, Sale, Adjustment, Return) |
| `/purchases` | Purchases | Record inbound POs with automatic warehouse stock incrementation |
| `/sales` | Sales & Invoicing | Record sales with stock limit validation and automatic inventory deduction |
| `/analytics` | Business Analytics | Revenue vs COGS vs Gross Profit, Turnover ratio, Fast & Slow moving SKUs, Supplier SLA scorecards |
| `/alerts` | Alert Center | Critical low-stock notices, dormant stock warnings, and reorder action triggers |
| `/reports` | Export Hub | Preview & download Sales, Valuation, Product Velocity, and Procurement audit summaries |

---

## 🔌 Architecture & Future Backend Integration

The frontend was engineered with clean abstraction layers that permit zero-rewrite connection to external backends:

```text
               ┌──────────────────────────────┐
               │    React.js Client (UI)      │
               └──────────────┬───────────────┘
                              │
               ┌──────────────▼───────────────┐
               │  services/api.js (Axios)     │
               └──────────────┬───────────────┘
                              │
               ┌──────────────▼───────────────┐
               │  Node.js + Express API       │
               │  (http://localhost:5000/api) │
               └───────┬──────────────┬───────┘
                       │              │
        ┌──────────────▼────┐    ┌────▼─────────────┐
        │   MongoDB Atlas   │    │  Socket.IO Server│
        └──────────────┬────┘    └────┬─────────────┘
                       │              │ (Live Stock Events)
        ┌──────────────▼────┐         │
        │ Python ETL / ML   │─────────┘
        │ Demand Prediction │
        └───────────────────┘
```

### 1. Connecting Node.js + Express Backend
Set your backend API URL in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
All calls through `services/*Service.js` will automatically route to your Express endpoints.

### 2. Connecting Python Analytics & Demand Forecasting (ETL)
The `smartReorderRecommendations` and `ProductPerformance` components expect JSON payloads from the Python predictive analytics pipeline (`/analytics/forecast` or `/analytics/reorder`).

### 3. Connecting Socket.IO Real-Time Updates
The `src/services/socketService.js` and `src/hooks/useRealtime.js` files provide subscription hooks for live server events:
- `inventory:stock_updated`
- `sales:new_sale`
- `purchases:new_purchase`
- `alert:critical_stock`

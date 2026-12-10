# Smart Inventory Analytics System

An enterprise-grade **Smart Inventory Management & Real-Time Analytics Platform** built with a decoupled three-tier architecture: a **React 18 + Vite** frontend dashboard, a **Node.js + Express + MongoDB** core REST API, and a **Python + FastAPI + scikit-learn** demand forecasting microservice.

---

## Table of Contents

- [System Architecture](#system-architecture)
- [Data Model (ERD)](#data-model-erd)
- [Request & Fallback Sequence](#request--fallback-sequence)
- [ML Demand Forecasting Pipeline](#ml-demand-forecasting-pipeline)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Application Routes & Modules](#application-routes--modules)
- [Backend REST API Reference](#backend-rest-api-reference)
- [Getting Started](#getting-started)
- [Implementation Status](#implementation-status)

---

## System Architecture

The platform separates presentation, transactional business logic, persistence, and machine-learning inference into independent services. Solid lines represent active connections implemented in the codebase; dashed lines represent integration hooks and scaffolded pipelines.

```mermaid
flowchart TB
    subgraph Client["Frontend SPA — React 18 + Vite (:3000)"]
        UI["Pages & Recharts Dashboards\n(Dashboard, Products, Suppliers, Inventory,\nSales, Purchases, Analytics, Alerts, Reports)"]
        CTX["State & Contexts\n(AuthContext, ThemeContext,\nuseProducts, useInventory, useAnalytics)"]
        SVC["Service Layer (Axios + Interceptors)\napi.js · *Service.js"]
        FALLBACK[("Browser localStorage\n+ mockData.js Fallback")]
        WS_CLIENT["SocketService & useRealtime\n(WebSocket Client Bridge)"]

        UI --> CTX --> SVC
        SVC -.->|"Offline / Unimplemented\nEndpoint Fallback"| FALLBACK
        UI --> WS_CLIENT
    end

    subgraph Server["Core Backend API — Node.js + Express (:5000)"]
        MW["Security & Validation Pipeline\n(Helmet · CORS · Morgan · JWT Auth · express-validator)"]
        ROUTES["REST Route Handlers\n/api/health · /api/auth\n/api/products · /api/suppliers"]
        CTRL["Controllers & Business Logic\n(Stock Status Auto-Calculation,\nSupplier Performance Metrics)"]
        ODM["Mongoose ODM"]
        WS_SERVER["Socket.IO Server\n(Planned Real-Time Events)"]

        MW --> ROUTES --> CTRL --> ODM
    end

    subgraph Data["Persistence Layer"]
        MONGO[("MongoDB\nsmart_inventory_db\nUsers · Products · Suppliers")]
    end

    subgraph AI["AI / ML Microservice — Python + FastAPI (:8000)"]
        FASTAPI["FastAPI App (app/main.py)\nGET / · GET /health"]
        TRAIN["Offline Training Pipeline\n(preprocess.py · train_demand_model.py)"]
        MODEL[("RandomForestRegressor\nmodels/demand_model.joblib")]

        TRAIN --> MODEL
        MODEL -.->|"Model Inference\n(Planned Endpoints)"| FASTAPI
    end

    SVC -->|"HTTP / JSON + JWT Bearer\nVITE_API_URL"| MW
    ODM <-->|"MONGO_URI"| MONGO
    WS_CLIENT <-.->|"inventory:stock_updated\nsales:new_sale · alert:critical_stock"| WS_SERVER
    CTRL -.->|"HTTP Requests\nAI_SERVICE_URL"| FASTAPI
```

---

## Data Model (ERD)

The MongoDB schema (defined in `server/models/`) centers on role-based users, suppliers, and SKU-tracked products with automated stock status evaluation (`IN_STOCK`, `LOW_STOCK`, `OUT_OF_STOCK`, `OVERSTOCKED`).

```mermaid
erDiagram
    SUPPLIER ||--o{ PRODUCT : "supplies (supplierId)"

    USER {
        ObjectId _id PK
        string name "Required, max 60 chars"
        string email UK "Required, lowercase"
        string password "Required, min 6 chars, bcrypt hashed"
        string role "ADMIN | STAFF (default: STAFF)"
        datetime createdAt
        datetime updatedAt
    }

    SUPPLIER {
        ObjectId _id PK
        string name "Required, max 100 chars"
        string email "Required, lowercase"
        string phone "Required"
        string address
        number leadTimeDays "Default: 5, min: 1"
        number reliabilityScore "0-100, default: 95.0"
        datetime createdAt
        datetime updatedAt
    }

    PRODUCT {
        ObjectId _id PK
        string name "Required, max 120 chars"
        string sku UK "Required, uppercase"
        string category "Required, indexed"
        string description
        number price "Selling price >= 0"
        number costPrice "Cost price >= 0"
        number currentStock "Default: 0, >= 0"
        number minimumStock "Default: 10, >= 0"
        number maximumStock "Default: 500, >= 1"
        ObjectId supplierId FK "Ref: Supplier"
        number leadTimeDays "Default: 5, >= 1"
        string status "IN_STOCK | LOW_STOCK | OUT_OF_STOCK | OVERSTOCKED"
        datetime createdAt
        datetime updatedAt
    }
```

### Automatic Stock Status Calculation

Before saving or updating a `Product` document (`Product.prototype.calculateStatus`), `server/models/Product.js` evaluates:

- `currentStock <= 0` → `OUT_OF_STOCK`
- `currentStock <= minimumStock` → `LOW_STOCK`
- `currentStock >= maximumStock` → `OVERSTOCKED`
- Otherwise → `IN_STOCK`

---

## Request & Fallback Sequence

The frontend `api.js` Axios client attaches JWT tokens automatically and redirects to `/login` on `401` responses. Each client service (`productService`, `supplierService`, `inventoryService`, `salesService`, `purchaseService`, `analyticsService`) calls the Express API first and falls back to `localStorage` + `mockData.js` if the request fails, allowing full UI exploration even when backend routes are offline.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as React Page / Hook
    participant Svc as Client Service (*Service.js)
    participant Axios as Axios Interceptor (api.js)
    participant API as Express API (:5000)
    participant DB as MongoDB
    participant Local as localStorage / mockData.js

    User->>UI: Perform action (e.g., load products, record sale)
    UI->>Svc: Invoke service method
    Svc->>Axios: HTTP request to VITE_API_URL
    Axios->>Axios: Attach Authorization: Bearer <token>
    Axios->>API: Forward request

    alt Backend reachable & route implemented
        API->>API: CORS, Helmet, express-validator, JWT protect()
        API->>DB: Mongoose query / mutation
        DB-->>API: Document(s)
        API-->>Axios: 200 / 201 JSON response
        Axios-->>Svc: response.data
        Svc-->>UI: Render live data
    else 401 Unauthorized
        API-->>Axios: 401 status
        Axios->>Local: Clear token & user session
        Axios-->>UI: Redirect to /login
    else Network error / Route not yet implemented
        API-->>Svc: Request error / 404
        Svc->>Local: Read or mutate localStorage state
        Local-->>Svc: Stateful mock payload
        Svc-->>UI: Render seamlessly with fallback data
    end
```

---

## ML Demand Forecasting Pipeline

The `ai-service/` workspace contains a FastAPI server alongside an offline scikit-learn training pipeline (`ai-service/training/`) designed to predict `quantity_sold` per product day.

```mermaid
flowchart LR
    RAW["data/raw/ecommerce.csv"] --> INSPECT["inpect_data.py\nSchema, null & stats check"]
    RAW --> PREP["preprocess.py\nDeduplication & dropna()"]
    PREP --> PROC["data/processed/training_data.csv\nFeatures: price, day_of_week, month,\nday_of_month, lag_1, lag_7, rolling_mean_7"]
    PROC --> SPLIT["Time-Based Split (80% / 20%)\nin train_demand_model.py"]
    SPLIT --> RF["RandomForestRegressor\nn_estimators=200, random_state=42"]
    RF --> EVAL["Evaluation Metrics\nMAE · RMSE · R²"]
    RF --> ARTIFACT["models/demand_model.joblib"]
    ARTIFACT -.-> SERVE["FastAPI Service (app/main.py)\nForecast & Reorder API"]
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, React Router v6, Recharts, Axios, Lucide React, Vanilla CSS (Dark/Light theme support) |
| **Backend** | Node.js (ESM), Express 4, Mongoose 8, MongoDB, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `morgan`, `express-validator` |
| **AI / ML Service** | Python, FastAPI, Uvicorn, pandas, NumPy, scikit-learn, joblib, PyMongo |

---

## Project Structure

```text
smart-inventory-system/
├── client/                         # React + Vite frontend (:3000)
│   ├── src/
│   │   ├── components/
│   │   │   ├── analytics/          # AnalyticsCard, RevenueChart, SalesTrendChart, Product/SupplierPerformance
│   │   │   ├── common/             # Button, ConfirmDialog, EmptyState, Loading, Modal, StatusBadge, ThemeToggle
│   │   │   ├── dashboard/          # StatCard, SalesChart, InventoryChart, CategoryChart, LowStockTable, ReorderRecommendation
│   │   │   ├── inventory/          # InventoryMovement, InventoryStatus, InventoryTable
│   │   │   ├── layout/             # Header, Sidebar, MobileSidebar, PageContainer
│   │   │   ├── products/           # ProductCard, ProductForm, ProductTable
│   │   │   └── suppliers/          # SupplierCard, SupplierForm, SupplierTable
│   │   ├── context/                # AuthContext, ThemeContext
│   │   ├── data/                   # mockData.js (sample products, suppliers, sales, purchases, alerts)
│   │   ├── hooks/                  # useAnalytics, useInventory, useProducts, useRealtime
│   │   ├── pages/                  # 13 route pages (Login, Dashboard, Products, Inventory, Sales, etc.)
│   │   ├── services/               # api.js, *Service.js, socketService.js
│   │   ├── utils/                  # constants.js, formatCurrency.js, formatDate.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Node.js + Express backend (:5000)
│   ├── config/                     # cors.js, db.js, env.js
│   ├── controllers/                # authController.js, productController.js, supplierController.js
│   ├── middleware/                 # authMiddleware.js (protect, authorize, adminOnly), errorMiddleware.js, validationMiddleware.js
│   ├── models/                     # User.js, Product.js, Supplier.js
│   ├── routes/                     # authRoutes.js, healthRoutes.js, productRoutes.js, supplierRoutes.js
│   ├── utils/                      # generateToken.js, logger.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── ai-service/                     # Python FastAPI & ML pipeline (:8000)
    ├── app/
    │   ├── main.py                 # FastAPI entrypoint (/ and /health)
    │   ├── requirements.txt
    │   ├── models/                 # Reserved for Pydantic / ML schemas
    │   ├── routes/                 # Reserved for inference API routers
    │   └── services/               # Reserved for prediction services
    ├── data/
    │   ├── raw/
    │   └── processed/
    ├── models/                     # Target directory for demand_model.joblib
    └── training/
        ├── inpect_data.py          # Raw dataset inspection script
        ├── preprocess.py           # Data cleaning helpers
        └── train_demand_model.py   # RandomForestRegressor training & evaluation
```

---

## Application Routes & Modules

All routes below are defined in `client/src/App.jsx` and wrapped by `ProtectedLayout` (except `/login`).

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/login` | `Login.jsx` | Authentication screen (demo credentials: `admin@example.com` / `admin123`) |
| `/dashboard` | `Dashboard.jsx` | Executive KPIs, 7-day sales trend, stock health donut, category chart, smart reorder suggestions |
| `/products` | `Products.jsx` | Searchable & filterable SKU catalog with table/grid views |
| `/products/add` | `AddProduct.jsx` | New product creation with SKU, pricing, thresholds, and supplier link |
| `/products/edit/:id` | `EditProduct.jsx` | Edit existing product details and stock thresholds |
| `/suppliers` | `Suppliers.jsx` | Supplier directory, contact info, and vendor management |
| `/inventory` | `Inventory.jsx` | Stock capacity tracking and inbound/outbound movement audit trail |
| `/purchases` | `Purchases.jsx` | Record purchase orders with automatic stock incrementation (via client fallback/service) |
| `/sales` | `Sales.jsx` | Sales recording with stock-limit validation and automatic stock deduction |
| `/analytics` | `Analytics.jsx` | Revenue vs. cost trends, product velocity (top vs. slow moving), and supplier performance |
| `/alerts` | `Alerts.jsx` | Low-stock, out-of-stock, and operational alert center |
| `/reports` | `Reports.jsx` | Operational summaries and report exports |

---

## Backend REST API Reference

Base URL: `http://localhost:5000`

### Health & Metadata

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | API overview and endpoint directory |
| `GET` | `/api/health` | Public | Server uptime, MongoDB connection status, and configured `AI_SERVICE_URL` |

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a user (`ADMIN` or `STAFF`, defaults to `STAFF`) and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate with email/password and return JWT |
| `GET` | `/api/auth/me` | Private | Get currently authenticated user profile |
| `POST` | `/api/auth/logout` | Public | Logout confirmation (client discards JWT) |

### Products (`/api/products`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Paginated list with `search`, `category`, `status`, `sortBy`, `sortOrder` |
| `GET` | `/api/products/search` | Public | Autocomplete search via `?q=` (max 10 results) |
| `GET` | `/api/products/low-stock` | Private | All products with `LOW_STOCK` status |
| `GET` | `/api/products/out-of-stock` | Private | All products with `OUT_OF_STOCK` status |
| `GET` | `/api/products/:id` | Public | Single product populated with supplier details |
| `POST` | `/api/products` | Private | Create a new product and auto-calculate stock status |
| `PUT` | `/api/products/:id` | Private | Update product fields and recalculate stock status |
| `DELETE` | `/api/products/:id` | Private (`ADMIN`) | Delete a product |

### Suppliers (`/api/suppliers`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/suppliers` | Private | Paginated supplier list enriched with `productCount` and `totalStockSupplied` |
| `GET` | `/api/suppliers/:id` | Private | Single supplier with list of supplied products |
| `GET` | `/api/suppliers/:id/performance` | Private | Supplier reliability rating (`EXCELLENT` / `GOOD` / `NEEDS_IMPROVEMENT`) and inventory cost metrics |
| `POST` | `/api/suppliers` | Private | Create a new supplier |
| `PUT` | `/api/suppliers/:id` | Private | Update supplier details |
| `DELETE` | `/api/suppliers/:id` | Private (`ADMIN`) | Delete supplier (blocked if products are still assigned) |

---

## Getting Started

### Prerequisites

- **Node.js** v18+ and **npm**
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Python** 3.10+ (for `ai-service`)

### 1. Backend Server (`server/`)

```bash
cd server
npm install
```

Create `server/.env` based on `server/.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/smart_inventory_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
AI_SERVICE_URL=http://localhost:8000
CLIENT_URL=http://localhost:3000
```

Start the backend server:

```bash
npm run dev
```

The API will listen on `http://localhost:5000`.

### 2. AI / ML Service (`ai-service/`)

```bash
cd ai-service
python -m venv venv
```

Activate the virtual environment:
- **Windows (PowerShell):** `.\venv\Scripts\Activate.ps1`
- **macOS / Linux:** `source venv/bin/activate`

Install dependencies and start FastAPI:

```bash
pip install -r app/requirements.txt
uvicorn app.main:app --reload --port 8000
```

To train the demand forecasting model (requires `ai-service/data/processed/training_data.csv`):

```bash
python training/train_demand_model.py
```

### 3. Frontend Client (`client/`)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

- **Default Demo Login:** `admin@example.com` / `admin123` (or click the Auto-fill option on `/login`).
- Optional `client/.env` override:
  ```env
  VITE_API_URL=http://localhost:5000/api
  ```

---

## Implementation Status

- **Implemented & Functional:**
  - Full React 18 frontend across all 12 application views with Recharts visualizations, dark/light themes, and stateful `localStorage` fallback persistence.
  - Express REST API with JWT authentication, role-based access control (`ADMIN` / `STAFF`), request validation, centralized error handling, and MongoDB CRUD + analytics for `Users`, `Products`, and `Suppliers`.
  - FastAPI health service (`ai-service/app/main.py`) and offline `RandomForestRegressor` training script (`ai-service/training/train_demand_model.py`).
- **Scaffolded / In Progress:**
  - Backend routes for `/api/sales`, `/api/purchases`, `/api/inventory/*`, `/api/analytics/*`, and `/api/alerts` (currently handled via client `localStorage` fallback when absent on the server).
  - Live Socket.IO server emission in `server/server.js` (client bridge ready in `client/src/services/socketService.js` and `useRealtime.js`).
  - FastAPI ML prediction routes in `ai-service/app/routes/` and `ai-service/app/services/` to serve `demand_model.joblib` over HTTP.
  - `server/seed/seedDatabase.js` referenced by `npm run seed` in `server/package.json`.

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Boxes,
  RefreshCw,
  Clock,
  PieChart as PieIcon,
  Filter
} from 'lucide-react';
import useAnalytics from '../hooks/useAnalytics';
import AnalyticsCard from '../components/analytics/AnalyticsCard';
import RevenueChart from '../components/analytics/RevenueChart';
import SalesTrendChart from '../components/analytics/SalesTrendChart';
import ProductPerformance from '../components/analytics/ProductPerformance';
import SupplierPerformance from '../components/analytics/SupplierPerformance';
import Loading from '../components/common/Loading';
import Button from '../components/common/Button';
import { formatCurrency, formatNumber } from '../utils/formatCurrency';
import { PRODUCT_CATEGORIES } from '../utils/constants';

export const Analytics = () => {
  const [timeframe, setTimeframe] = useState('30d');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { salesAnalytics, supplierAnalytics, loading, refetch } = useAnalytics(timeframe);

  if (loading) {
    return <Loading message="Computing complex analytics & demand metrics..." minHeight="400px" />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            Inventory & Sales Analytics
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Understand sales velocity, gross margins, inventory turnover, and vendor performance
          </p>
        </div>

        <div className="toolbar-actions">
          {/* Timeframe selector */}
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="form-control"
            style={{ width: 'auto' }}
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last Quarter (90 Days)</option>
            <option value="1y">Year to Date (FY 2026)</option>
          </select>

          <Button
            variant="secondary"
            icon={RefreshCw}
            onClick={refetch}
          >
            Recalculate
          </Button>
        </div>
      </div>

      {/* SECTION 1: SALES ANALYTICS KPIS */}
      <div>
        <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <TrendingUp size={18} style={{ color: 'var(--primary-600)' }} />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Sales & Revenue Metrics</h2>
        </div>
        <div className="grid-4">
          <AnalyticsCard
            title="Total Revenue"
            value={formatCurrency(salesAnalytics?.totalRevenue || 374945)}
            change="18.4%"
            isPositive={true}
            icon={DollarSign}
          />
          <AnalyticsCard
            title="Total Orders"
            value={formatNumber(salesAnalytics?.totalOrders || 30)}
            change="12.1%"
            isPositive={true}
            icon={ShoppingCart}
          />
          <AnalyticsCard
            title="Total Units Sold"
            value={formatNumber(salesAnalytics?.unitsSold || 428)}
            change="8.6%"
            isPositive={true}
            icon={Boxes}
          />
          <AnalyticsCard
            title="Average Order Value"
            value={formatCurrency(salesAnalytics?.avgOrderValue || 12498)}
            change="5.2%"
            isPositive={true}
            icon={BarChart3}
          />
        </div>
      </div>

      {/* SECTION 2: CHARTS (Revenue Trend & Sales Volume) */}
      <div className="grid-2">
        <RevenueChart data={salesAnalytics?.monthlyRevenue} />
        <SalesTrendChart data={salesAnalytics?.salesTrend} />
      </div>

      {/* SECTION 3: INVENTORY ANALYTICS KPIS */}
      <div>
        <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Boxes size={18} style={{ color: 'var(--primary-600)' }} />
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Inventory Turnover & Efficiency</h2>
        </div>
        <div className="grid-4">
          <AnalyticsCard
            title="Inventory Turnover Ratio"
            value="4.8x"
            change="0.4x"
            changeText="benchmark 4.0x+"
            isPositive={true}
            icon={RefreshCw}
          />
          <AnalyticsCard
            title="Days Sales of Inventory"
            value="24.5 Days"
            change="-3.2 days"
            changeText="holding duration"
            isPositive={true}
            icon={Clock}
          />
          <AnalyticsCard
            title="Stockout Frequency"
            value="3.2%"
            change="-1.5%"
            changeText="low stock breach rate"
            isPositive={true}
            icon={TrendingUp}
          />
          <AnalyticsCard
            title="Gross Margin ROI (GMROI)"
            value="182%"
            change="14%"
            changeText="return on capital"
            isPositive={true}
            icon={DollarSign}
          />
        </div>
      </div>

      {/* SECTION 4: PRODUCT PERFORMANCE (Top Selling vs Slow Moving) */}
      <ProductPerformance
        topSelling={salesAnalytics?.topSelling}
        slowMoving={salesAnalytics?.slowMoving}
      />

      {/* SECTION 5: SUPPLIER PERFORMANCE SCORECARD */}
      <SupplierPerformance suppliers={supplierAnalytics} />
    </div>
  );
};

export default Analytics;

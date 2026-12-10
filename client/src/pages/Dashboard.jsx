import React, { useState, useEffect } from 'react';
import { Package, Boxes, TrendingUp, AlertTriangle, ArrowUpRight, Sparkles } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import SalesChart from '../components/dashboard/SalesChart';
import InventoryChart from '../components/dashboard/InventoryChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import LowStockTable from '../components/dashboard/LowStockTable';
import RecentActivity from '../components/dashboard/RecentActivity';
import ReorderRecommendation from '../components/dashboard/ReorderRecommendation';
import Loading from '../components/common/Loading';
import { useAuth } from '../context/AuthContext';
import analyticsService from '../services/analyticsService';
import inventoryService from '../services/inventoryService';
import { formatCurrency, formatNumber } from '../utils/formatCurrency';

export const Dashboard = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState(null);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [inventorySummary, setInventorySummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        const [metricData, lowData, invSum] = await Promise.all([
          analyticsService.getDashboardMetrics(),
          inventoryService.getLowStockItems(),
          inventoryService.getSummary()
        ]);
        setMetrics(metricData);
        setLowStockItems(lowData);
        setInventorySummary(invSum);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return <Loading message="Loading dashboard analytics & inventory status..." minHeight="400px" />;
  }

  const greeting = "Good morning";
  const userName = user?.name ? user.name.split(' ')[0] : 'Admin';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Welcome Banner / Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            {greeting}, {userName}
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Here's what's happening with your inventory and sales operations today.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success-text)', backgroundColor: 'var(--success-bg)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--success-border)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--success-solid)' }} />
            System Live • Socket Ready
          </span>
        </div>
      </div>

      {/* 4 Top KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Total Products"
          value={formatNumber(inventorySummary?.totalProducts || 248)}
          icon={Package}
          trend="+12%"
          trendLabel="active SKUs"
          subtitle="Registered catalog items"
        />
        <StatCard
          title="Total Stock"
          value={formatNumber(inventorySummary?.totalStock || 10420)}
          icon={Boxes}
          trend="+5.4%"
          trendLabel="warehouse units"
          subtitle="Units across all categories"
        />
        <StatCard
          title="Today's Sales"
          value={formatCurrency(metrics?.todaySales || 82450)}
          icon={TrendingUp}
          trend="+18.2%"
          trendLabel="vs yesterday"
          variant="success"
        />
        <StatCard
          title="Low Stock Items"
          value={formatNumber(inventorySummary?.lowStockCount || 17)}
          icon={AlertTriangle}
          trend="Needs Action"
          trendLabel="threshold alerts"
          variant="warning"
        />
      </div>

      {/* Row 1: Sales Trend Chart & Inventory Health Status */}
      <div className="grid-2-1">
        <SalesChart data={metrics?.salesTrend} />
        <InventoryChart
          healthy={inventorySummary?.healthyCount || 14}
          lowStock={inventorySummary?.lowStockCount || 4}
          outOfStock={inventorySummary?.outOfStockCount || 3}
        />
      </div>

      {/* Row 2: Category Breakdown & Top Selling Products */}
      <div className="grid-2">
        <CategoryChart data={metrics?.categorySales} />

        {/* Top Selling Products List */}
        <div className="card" style={{ height: '100%' }}>
          <div className="card-header">
            <div>
              <h3 className="card-title">Top Selling Products</h3>
              <p className="card-subtitle">Fastest moving items by units sold and revenue</p>
            </div>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Units Sold</th>
                  <th>Total Revenue</th>
                </tr>
              </thead>
              <tbody>
                {metrics?.topProducts?.map((p, idx) => (
                  <tr key={idx}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{p.product}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)' }}>{p.category}</div>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--primary-700)' }}>
                      {p.unitsSold} units
                    </td>
                    <td style={{ fontWeight: 600 }}>{formatCurrency(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Row 3: Low Stock Alerts & Recent Activity Feed */}
      <div className="grid-2-1">
        <LowStockTable items={lowStockItems} />
        <RecentActivity />
      </div>

      {/* Row 4: Smart Reorder Recommendations (Python Analytics Integration Preview) */}
      <ReorderRecommendation recommendations={metrics?.reorderRecommendations} />
    </div>
  );
};

export default Dashboard;

import { useState, useEffect, useCallback } from 'react';
import analyticsService from '../services/analyticsService';

export const useAnalytics = (timeframe = '7d') => {
  const [dashboardData, setDashboardData] = useState(null);
  const [salesAnalytics, setSalesAnalytics] = useState(null);
  const [supplierAnalytics, setSupplierAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [dash, sales, suppliers] = await Promise.all([
        analyticsService.getDashboardMetrics(),
        analyticsService.getSalesAnalytics({ timeframe }),
        analyticsService.getSupplierAnalytics()
      ]);
      setDashboardData(dash);
      setSalesAnalytics(sales);
      setSupplierAnalytics(suppliers);
    } catch (err) {
      setError(err.message || 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }, [timeframe]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    dashboardData,
    salesAnalytics,
    supplierAnalytics,
    loading,
    error,
    refetch: fetchAnalytics
  };
};

export default useAnalytics;

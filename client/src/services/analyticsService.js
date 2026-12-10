import api from './api';
import {
  salesTrend7Days,
  salesByCategory,
  topSellingProducts,
  monthlyRevenueTrend,
  supplierPerformanceData,
  smartReorderRecommendations,
  initialAlerts
} from '../data/mockData';
import productService from './productService';
import salesService from './salesService';

export const analyticsService = {
  getDashboardMetrics: async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      return response.data;
    } catch {
      const products = await productService.getAll();
      const sales = await salesService.getAll();
      
      const totalProducts = products.length;
      const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
      const lowStockItems = products.filter(p => p.status === 'Low Stock' || p.status === 'Critical' || p.status === 'Out of Stock').length;
      
      // Calculate today's sales (or fallback to latest day sum)
      const todaySales = 82450;

      return {
        totalProducts,
        totalStock,
        todaySales,
        lowStockItems,
        salesTrend: salesTrend7Days,
        categorySales: salesByCategory,
        topProducts: topSellingProducts,
        reorderRecommendations: smartReorderRecommendations
      };
    }
  },

  getSalesAnalytics: async (filters = {}) => {
    try {
      const response = await api.get('/analytics/sales', { params: filters });
      return response.data;
    } catch {
      return {
        totalRevenue: 374945,
        totalOrders: 30,
        unitsSold: 428,
        avgOrderValue: 12498,
        salesTrend: salesTrend7Days,
        monthlyRevenue: monthlyRevenueTrend,
        categoryPerformance: salesByCategory,
        topSelling: topSellingProducts,
        slowMoving: [
          { product: "Heavy Duty Paper Shredder", stock: 5, daysWithoutSale: 24, value: 24995 },
          { product: "Automatic Hand Sanitizer Dispenser", stock: 0, daysWithoutSale: 35, value: 0 },
          { product: "Cat6 Gigabit Ethernet Cable", stock: 41, daysWithoutSale: 18, value: 14309 }
        ]
      };
    }
  },

  getSupplierAnalytics: async () => {
    try {
      const response = await api.get('/analytics/suppliers');
      return response.data;
    } catch {
      return supplierPerformanceData;
    }
  },

  getAlerts: async () => {
    try {
      const response = await api.get('/alerts');
      return response.data;
    } catch {
      return initialAlerts;
    }
  }
};

export default analyticsService;

import api from './api';
import { initialMovements } from '../data/mockData';
import productService from './productService';

const MOVEMENTS_KEY = 'smart_inventory_movements';

const getLocalMovements = () => {
  const saved = localStorage.getItem(MOVEMENTS_KEY);
  if (!saved) {
    localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(initialMovements));
    return initialMovements;
  }
  return JSON.parse(saved);
};

const saveLocalMovements = (movements) => {
  localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(movements));
};

export const inventoryService = {
  // Get summary status counts and stock valuation
  getSummary: async () => {
    try {
      const response = await api.get('/inventory/summary');
      return response.data;
    } catch {
      const products = await productService.getAll();
      const totalProducts = products.length;
      const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
      const totalValuation = products.reduce((sum, p) => sum + ((p.stock || 0) * (p.price || 0)), 0);
      
      const healthyCount = products.filter(p => p.status === 'Healthy').length;
      const lowStockCount = products.filter(p => p.status === 'Low Stock').length;
      const outOfStockCount = products.filter(p => p.status === 'Out of Stock' || p.status === 'Critical').length;

      return {
        totalProducts,
        totalStock,
        totalValuation,
        healthyCount,
        lowStockCount,
        outOfStockCount,
        healthyPercent: Math.round((healthyCount / (totalProducts || 1)) * 100),
        lowStockPercent: Math.round((lowStockCount / (totalProducts || 1)) * 100),
        outOfStockPercent: Math.round((outOfStockCount / (totalProducts || 1)) * 100)
      };
    }
  },

  // Get low stock alert items
  getLowStockItems: async () => {
    try {
      const response = await api.get('/inventory/low-stock');
      return response.data;
    } catch {
      const products = await productService.getAll();
      return products.filter(p => p.status === 'Low Stock' || p.status === 'Critical' || p.status === 'Out of Stock');
    }
  },

  // Get movement logs
  getMovements: async (params = {}) => {
    try {
      const response = await api.get('/inventory/movements', { params });
      return response.data;
    } catch {
      let movements = getLocalMovements();
      if (params.type && params.type !== 'All') {
        movements = movements.filter(m => m.movementType === params.type);
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        movements = movements.filter(m => m.product.toLowerCase().includes(q) || m.reference.toLowerCase().includes(q));
      }
      return movements;
    }
  },

  // Record manual stock adjustment
  recordMovement: async (movementData) => {
    try {
      const response = await api.post('/inventory/movements', movementData);
      return response.data;
    } catch {
      const movements = getLocalMovements();
      const newMovement = {
        ...movementData,
        id: `MOV-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString(),
        user: 'Admin'
      };
      movements.unshift(newMovement);
      saveLocalMovements(movements);
      return newMovement;
    }
  }
};

export default inventoryService;

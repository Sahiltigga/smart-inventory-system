import api from './api';
import { initialPurchases } from '../data/mockData';
import productService from './productService';
import inventoryService from './inventoryService';

const PURCHASES_KEY = 'smart_inventory_purchases';

const getLocalPurchases = () => {
  const saved = localStorage.getItem(PURCHASES_KEY);
  if (!saved) {
    localStorage.setItem(PURCHASES_KEY, JSON.stringify(initialPurchases));
    return initialPurchases;
  }
  return JSON.parse(saved);
};

const saveLocalPurchases = (purchases) => {
  localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
};

export const purchaseService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/purchases', { params });
      return response.data;
    } catch {
      let purchases = getLocalPurchases();
      if (params.search) {
        const q = params.search.toLowerCase();
        purchases = purchases.filter(
          p => p.product.toLowerCase().includes(q) || p.supplier.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
        );
      }
      return purchases;
    }
  },

  create: async (purchaseData) => {
    try {
      const response = await api.post('/purchases', purchaseData);
      return response.data;
    } catch {
      const purchases = getLocalPurchases();
      const quantity = Number(purchaseData.quantity) || 1;
      const price = Number(purchaseData.purchasePrice) || 0;
      const total = quantity * price;

      const newPurchase = {
        id: `PUR-2026-${(purchases.length + 51).toString().padStart(3, '0')}`,
        supplier: purchaseData.supplier,
        product: purchaseData.product,
        productId: purchaseData.productId,
        quantity,
        purchasePrice: price,
        total,
        date: purchaseData.date || new Date().toISOString(),
        status: 'Received'
      };

      purchases.unshift(newPurchase);
      saveLocalPurchases(purchases);

      // Auto update stock and log movement
      if (purchaseData.productId) {
        try {
          const product = await productService.getById(purchaseData.productId);
          const previousStock = product.stock;
          const newStock = previousStock + quantity;
          await productService.update(product.id, { stock: newStock });

          await inventoryService.recordMovement({
            product: product.name,
            movementType: 'PURCHASE',
            quantity: quantity,
            previousStock,
            newStock,
            reference: newPurchase.id
          });
        } catch (e) {
          console.warn('Auto stock update notice:', e);
        }
      }

      return newPurchase;
    }
  }
};

export default purchaseService;

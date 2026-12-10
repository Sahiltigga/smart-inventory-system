import api from './api';
import { initialSales } from '../data/mockData';
import productService from './productService';
import inventoryService from './inventoryService';

const SALES_KEY = 'smart_inventory_sales';

const getLocalSales = () => {
  const saved = localStorage.getItem(SALES_KEY);
  if (!saved) {
    localStorage.setItem(SALES_KEY, JSON.stringify(initialSales));
    return initialSales;
  }
  return JSON.parse(saved);
};

const saveLocalSales = (sales) => {
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
};

export const salesService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/sales', { params });
      return response.data;
    } catch {
      let sales = getLocalSales();
      if (params.search) {
        const q = params.search.toLowerCase();
        sales = sales.filter(
          s => s.product.toLowerCase().includes(q) || (s.customer && s.customer.toLowerCase().includes(q)) || s.id.toLowerCase().includes(q)
        );
      }
      return sales;
    }
  },

  create: async (saleData) => {
    try {
      const response = await api.post('/sales', saleData);
      return response.data;
    } catch {
      const product = await productService.getById(saleData.productId);
      const quantity = Number(saleData.quantity) || 1;
      
      if (product.stock < quantity) {
        throw new Error(`Insufficient stock! Available quantity is ${product.stock}, but requested ${quantity}.`);
      }

      const sales = getLocalSales();
      const sellingPrice = Number(saleData.sellingPrice) || product.price;
      const totalAmount = quantity * sellingPrice;

      const newSale = {
        id: `SAL-2026-${(sales.length + 101).toString().padStart(3, '0')}`,
        product: product.name,
        productId: product.id,
        quantity,
        sellingPrice,
        totalAmount,
        date: saleData.date || new Date().toISOString(),
        customer: saleData.customer || 'Walk-in Customer'
      };

      sales.unshift(newSale);
      saveLocalSales(sales);

      // Decrement stock
      const previousStock = product.stock;
      const newStock = previousStock - quantity;
      await productService.update(product.id, { stock: newStock });

      // Log movement
      await inventoryService.recordMovement({
        product: product.name,
        movementType: 'SALE',
        quantity: -quantity,
        previousStock,
        newStock,
        reference: newSale.id
      });

      return newSale;
    }
  }
};

export default salesService;

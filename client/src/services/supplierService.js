import api from './api';
import { initialSuppliers } from '../data/mockData';

const STORAGE_KEY = 'smart_inventory_suppliers';

const getLocalSuppliers = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSuppliers));
    return initialSuppliers;
  }
  return JSON.parse(saved);
};

const saveLocalSuppliers = (suppliers) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers));
};

export const supplierService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/suppliers', { params });
      return response.data;
    } catch {
      let suppliers = getLocalSuppliers();
      if (params.search) {
        const q = params.search.toLowerCase();
        suppliers = suppliers.filter(
          s => s.name.toLowerCase().includes(q) || s.contact.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
        );
      }
      return suppliers;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/suppliers/${id}`);
      return response.data;
    } catch {
      const suppliers = getLocalSuppliers();
      const sup = suppliers.find(s => s.id === id);
      if (!sup) throw new Error('Supplier not found');
      return sup;
    }
  },

  create: async (supplierData) => {
    try {
      const response = await api.post('/suppliers', supplierData);
      return response.data;
    } catch {
      const suppliers = getLocalSuppliers();
      const newSupplier = {
        ...supplierData,
        id: `sup-${Date.now().toString().slice(-4)}`,
        productsSupplied: Number(supplierData.productsSupplied) || 0,
        totalPurchases: 0,
        status: supplierData.status || 'Active'
      };
      suppliers.unshift(newSupplier);
      saveLocalSuppliers(suppliers);
      return newSupplier;
    }
  },

  update: async (id, supplierData) => {
    try {
      const response = await api.put(`/suppliers/${id}`, supplierData);
      return response.data;
    } catch {
      const suppliers = getLocalSuppliers();
      const index = suppliers.findIndex(s => s.id === id);
      if (index === -1) throw new Error('Supplier not found');
      suppliers[index] = { ...suppliers[index], ...supplierData };
      saveLocalSuppliers(suppliers);
      return suppliers[index];
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/suppliers/${id}`);
      return response.data;
    } catch {
      let suppliers = getLocalSuppliers();
      suppliers = suppliers.filter(s => s.id !== id);
      saveLocalSuppliers(suppliers);
      return { success: true, id };
    }
  }
};

export default supplierService;

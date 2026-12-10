import api from './api';
import { initialProducts } from '../data/mockData';

const STORAGE_KEY = 'smart_inventory_products';

const getLocalProducts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
    return initialProducts;
  }
  return JSON.parse(saved);
};

const saveLocalProducts = (products) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

export const productService = {
  // Get all products with optional filter/search
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch {
      // Mock Fallback
      let products = getLocalProducts();
      if (params.search) {
        const query = params.search.toLowerCase();
        products = products.filter(
          p => p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query)
        );
      }
      if (params.category && params.category !== 'All') {
        products = products.filter(p => p.category === params.category);
      }
      if (params.status && params.status !== 'All') {
        products = products.filter(p => p.status === params.status);
      }
      return products;
    }
  },

  // Get single product by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch {
      const products = getLocalProducts();
      const product = products.find(p => p.id === id);
      if (!product) throw new Error('Product not found');
      return product;
    }
  },

  // Create a new product
  create: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch {
      const products = getLocalProducts();
      const newProduct = {
        ...productData,
        id: `prod-${Date.now().toString().slice(-4)}`,
        stock: Number(productData.stock) || 0,
        price: Number(productData.price) || 0,
        minimumStock: Number(productData.minimumStock) || 0,
        maximumStock: Number(productData.maximumStock) || 100,
        status: (Number(productData.stock) <= 0) ? 'Out of Stock' : (Number(productData.stock) <= Number(productData.minimumStock)) ? 'Low Stock' : 'Healthy'
      };
      products.unshift(newProduct);
      saveLocalProducts(products);
      return newProduct;
    }
  },

  // Update product
  update: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data;
    } catch {
      const products = getLocalProducts();
      const index = products.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Product not found');
      
      const stock = Number(productData.stock !== undefined ? productData.stock : products[index].stock);
      const minStock = Number(productData.minimumStock !== undefined ? productData.minimumStock : products[index].minimumStock);
      
      let status = 'Healthy';
      if (stock <= 0) status = 'Out of Stock';
      else if (stock <= minStock) status = 'Low Stock';
      
      const updated = {
        ...products[index],
        ...productData,
        stock,
        price: Number(productData.price !== undefined ? productData.price : products[index].price),
        minimumStock: minStock,
        maximumStock: Number(productData.maximumStock !== undefined ? productData.maximumStock : products[index].maximumStock),
        status
      };
      products[index] = updated;
      saveLocalProducts(products);
      return updated;
    }
  },

  // Delete product
  delete: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch {
      let products = getLocalProducts();
      products = products.filter(p => p.id !== id);
      saveLocalProducts(products);
      return { success: true, id };
    }
  }
};

export default productService;

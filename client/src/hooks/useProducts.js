import { useState, useEffect, useCallback } from 'react';
import productService from '../services/productService';

export const useProducts = (initialParams = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchProducts = useCallback(async (customParams) => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getAll(customParams || params);
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Unable to load products.');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addProduct = async (productData) => {
    const created = await productService.create(productData);
    setProducts(prev => [created, ...prev]);
    return created;
  };

  const updateProduct = async (id, productData) => {
    const updated = await productService.update(id, productData);
    setProducts(prev => prev.map(p => (p.id === id ? updated : p)));
    return updated;
  };

  const deleteProduct = async (id) => {
    await productService.delete(id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return {
    products,
    loading,
    error,
    params,
    setParams,
    refetch: fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct
  };
};

export default useProducts;

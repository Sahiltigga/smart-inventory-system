import { useState, useEffect, useCallback } from 'react';
import inventoryService from '../services/inventoryService';

export const useInventory = () => {
  const [summary, setSummary] = useState(null);
  const [movements, setMovements] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInventoryData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [sumData, movData, lowData] = await Promise.all([
        inventoryService.getSummary(),
        inventoryService.getMovements(),
        inventoryService.getLowStockItems()
      ]);
      setSummary(sumData);
      setMovements(movData);
      setLowStockItems(lowData);
    } catch (err) {
      setError(err.message || 'Failed to load inventory data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInventoryData();
  }, [fetchInventoryData]);

  return {
    summary,
    movements,
    lowStockItems,
    loading,
    error,
    refetch: fetchInventoryData
  };
};

export default useInventory;

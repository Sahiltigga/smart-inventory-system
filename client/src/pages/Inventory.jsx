import React, { useState } from 'react';
import { Search, Plus, RefreshCw, Filter, Layers, ArrowUpDown } from 'lucide-react';
import useInventory from '../hooks/useInventory';
import useProducts from '../hooks/useProducts';
import InventoryStatus from '../components/inventory/InventoryStatus';
import InventoryTable from '../components/inventory/InventoryTable';
import InventoryMovement from '../components/inventory/InventoryMovement';
import Loading from '../components/common/Loading';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { PRODUCT_CATEGORIES } from '../utils/constants';
import inventoryService from '../services/inventoryService';
import productService from '../services/productService';

export const Inventory = () => {
  const { summary, movements, loading: invLoading, refetch: refetchInventory } = useInventory();
  const { products, loading: prodLoading, refetch: refetchProducts } = useProducts();

  const [activeTab, setActiveTab] = useState('stock'); // 'stock' | 'movement'
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Manual Adjustment Modal
  const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
  const [adjustProductId, setAdjustProductId] = useState('');
  const [adjustType, setAdjustType] = useState('ADJUSTMENT');
  const [adjustQuantity, setAdjustQuantity] = useState('');
  const [adjustReason, setAdjustReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredProducts = products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleManualAdjustment = async (e) => {
    e.preventDefault();
    if (!adjustProductId || !adjustQuantity) return;

    try {
      setSubmitting(true);
      const product = await productService.getById(adjustProductId);
      const qtyChange = Number(adjustQuantity);
      const previousStock = product.stock;
      const newStock = Math.max(0, previousStock + qtyChange);

      await productService.update(product.id, { stock: newStock });
      await inventoryService.recordMovement({
        product: product.name,
        movementType: adjustType,
        quantity: qtyChange,
        previousStock,
        newStock,
        reference: adjustReason || 'Manual physical audit adjustment'
      });

      setIsAdjustmentModalOpen(false);
      setAdjustProductId('');
      setAdjustQuantity('');
      setAdjustReason('');
      await Promise.all([refetchProducts(), refetchInventory()]);
    } catch (err) {
      console.error('Error submitting adjustment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const loading = invLoading || prodLoading;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            Inventory Management
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Monitor stock health, storage capacity ratios, thresholds, and audit movement logs
          </p>
        </div>

        <div className="toolbar-actions">
          <Button
            variant="secondary"
            icon={RefreshCw}
            onClick={() => {
              refetchProducts();
              refetchInventory();
            }}
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setIsAdjustmentModalOpen(true)}
          >
            Stock Adjustment
          </Button>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <InventoryStatus summary={summary} />

      {/* Navigation Tabs (Current Stock vs Movement Logs) */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--neutral-200)', gap: '1.5rem', paddingBottom: '0.25rem' }}>
        <button
          onClick={() => setActiveTab('stock')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'stock' ? '2px solid var(--primary-600)' : '2px solid transparent',
            padding: '0.5rem 0.25rem',
            fontSize: '0.9rem',
            fontWeight: activeTab === 'stock' ? 600 : 500,
            color: activeTab === 'stock' ? 'var(--primary-700)' : 'var(--neutral-600)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Layers size={16} /> Current Stock Status ({filteredProducts.length})
        </button>
        <button
          onClick={() => setActiveTab('movement')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'movement' ? '2px solid var(--primary-600)' : '2px solid transparent',
            padding: '0.5rem 0.25rem',
            fontSize: '0.9rem',
            fontWeight: activeTab === 'movement' ? 600 : 500,
            color: activeTab === 'movement' ? 'var(--primary-700)' : 'var(--neutral-600)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <ArrowUpDown size={16} /> Movement Audit Ledger ({movements.length})
        </button>
      </div>

      {activeTab === 'stock' && (
        <>
          {/* Filters Bar */}
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="search-input-wrapper" style={{ flex: 1, minWidth: '240px' }}>
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter stock by SKU or product name..."
                  className="form-control"
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.8125rem', color: 'var(--neutral-600)', fontWeight: 500 }}>Category:</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-control"
                  style={{ width: 'auto', minWidth: '150px' }}
                >
                  <option value="All">All Categories</option>
                  {PRODUCT_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.8125rem', color: 'var(--neutral-600)', fontWeight: 500 }}>Status:</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="form-control"
                  style={{ width: 'auto', minWidth: '140px' }}
                >
                  <option value="All">All Statuses</option>
                  <option value="Healthy">Healthy</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Critical">Critical</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <Loading message="Loading inventory records..." minHeight="300px" />
          ) : (
            <InventoryTable products={filteredProducts} />
          )}
        </>
      )}

      {activeTab === 'movement' && (
        <InventoryMovement movements={movements} />
      )}

      {/* Manual Stock Adjustment Modal */}
      <Modal
        isOpen={isAdjustmentModalOpen}
        onClose={() => setIsAdjustmentModalOpen(false)}
        title="Record Stock Adjustment"
        subtitle="Log physical audits, damaged writes-off, internal transfers or customer returns"
      >
        <form onSubmit={handleManualAdjustment}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label required">Select Product</label>
              <select
                value={adjustProductId}
                onChange={(e) => setAdjustProductId(e.target.value)}
                className="form-control"
                required
              >
                <option value="">Select a product...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Current Stock: {p.stock})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label required">Movement Type</label>
                <select
                  value={adjustType}
                  onChange={(e) => setAdjustType(e.target.value)}
                  className="form-control"
                >
                  <option value="ADJUSTMENT">ADJUSTMENT (Audit)</option>
                  <option value="RETURN">RETURN (Restock)</option>
                  <option value="PURCHASE">PURCHASE (Direct Stock)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label required">Quantity Delta</label>
                <input
                  type="number"
                  value={adjustQuantity}
                  onChange={(e) => setAdjustQuantity(e.target.value)}
                  placeholder="e.g. +10 or -5"
                  className="form-control"
                  required
                />
                <small style={{ color: 'var(--neutral-400)' }}>Use negative (-) to reduce stock</small>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label required">Audit Note / Reason</label>
              <textarea
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
                placeholder="e.g. Quarterly physical cycle count adjustment or warehouse damage write-off"
                className="form-control"
                rows="2"
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <Button
              variant="secondary"
              onClick={() => setIsAdjustmentModalOpen(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
            >
              Apply Adjustment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Inventory;

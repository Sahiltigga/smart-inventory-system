import React, { useState, useEffect } from 'react';
import { Plus, Search, ShoppingBag, CheckCircle, Calendar, DollarSign } from 'lucide-react';
import purchaseService from '../services/purchaseService';
import productService from '../services/productService';
import supplierService from '../services/supplierService';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import StatusBadge from '../components/common/StatusBadge';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';

export const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Form Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState('');
  const [quantity, setQuantity] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [purList, prodList, supList] = await Promise.all([
        purchaseService.getAll(),
        productService.getAll(),
        supplierService.getAll()
      ]);
      setPurchases(purList);
      setProducts(prodList);
      setSuppliers(supList);
    } catch (err) {
      console.error('Failed to load purchases:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleProductChange = (prodId) => {
    setSelectedProductId(prodId);
    const prod = products.find(p => p.id === prodId);
    if (prod) {
      setSelectedSupplier(prod.supplier || (suppliers[0]?.name || ''));
      // Default purchase price estimated at 60-70% of selling price
      setPurchasePrice(Math.round(prod.price * 0.65));
    }
  };

  const handleRecordPurchase = async (e) => {
    e.preventDefault();
    if (!selectedProductId || !quantity || !purchasePrice) return;

    try {
      setSaving(true);
      const prod = products.find(p => p.id === selectedProductId);

      await purchaseService.create({
        productId: prod.id,
        product: prod.name,
        supplier: selectedSupplier || prod.supplier,
        quantity: Number(quantity),
        purchasePrice: Number(purchasePrice),
        date: new Date(purchaseDate).toISOString()
      });

      setIsModalOpen(false);
      setSelectedProductId('');
      setQuantity('');
      setPurchasePrice('');
      setToastMessage(`Purchase order successfully recorded! Stock for "${prod.name}" increased by +${quantity} units.`);
      setTimeout(() => setToastMessage(null), 4000);
      await loadData();
    } catch (err) {
      console.error('Error creating purchase:', err);
    } finally {
      setSaving(false);
    }
  };

  const filteredPurchases = purchases.filter(p =>
    p.product.toLowerCase().includes(search.toLowerCase()) ||
    p.supplier.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  const totalSpend = filteredPurchases.reduce((sum, p) => sum + (p.total || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast toast-success" style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999 }}>
          <CheckCircle size={18} style={{ color: 'var(--success-solid)' }} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            Purchase Orders & Procurement
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Record inbound stock replenishments, supplier invoices, and unit purchase costs
          </p>
        </div>

        <div className="toolbar-actions">
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Record Purchase
          </Button>
        </div>
      </div>

      {/* Quick Stats Summary */}
      <div className="grid-3">
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Total Procurement Spend
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {formatCurrency(totalSpend)}
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Total Inbound Orders
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {filteredPurchases.length} Purchase Orders
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Active Suppliers
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {suppliers.length} Vendors
          </div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="card" style={{ padding: '1rem' }}>
        <div className="search-input-wrapper" style={{ width: '100%', maxWidth: '400px' }}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search PO ID, product name, or supplier..."
            className="form-control"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <Loading message="Loading purchase records..." minHeight="300px" />
      ) : filteredPurchases.length === 0 ? (
        <EmptyState
          title="No purchase orders found"
          description="Record a new inventory purchase order to replenish stock."
          actionLabel="Record Purchase"
          onAction={() => setIsModalOpen(true)}
        />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Purchase ID</th>
                <th>Date</th>
                <th>Product</th>
                <th>Supplier</th>
                <th>Quantity</th>
                <th>Unit Cost</th>
                <th>Total Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPurchases.map((po) => (
                <tr key={po.id}>
                  <td>
                    <code style={{ fontSize: '0.78rem', backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px' }}>
                      {po.id}
                    </code>
                  </td>
                  <td style={{ fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                    {formatDate(po.date)}
                  </td>
                  <td style={{ fontWeight: 600 }}>{po.product}</td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--neutral-700)' }}>{po.supplier}</td>
                  <td style={{ fontWeight: 600, color: 'var(--success-text)' }}>+{po.quantity} units</td>
                  <td>{formatCurrency(po.purchasePrice)}</td>
                  <td style={{ fontWeight: 700, color: 'var(--neutral-900)' }}>{formatCurrency(po.total)}</td>
                  <td>
                    <StatusBadge status={po.status || 'Received'} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Record Purchase Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Inbound Purchase Order"
        subtitle="Replenish warehouse stock and update cost records"
      >
        <form onSubmit={handleRecordPurchase}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label required">Select Product to Restock</label>
              <select
                value={selectedProductId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="form-control"
                required
              >
                <option value="">Select product...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Current: {p.stock} units, Price: ₹{p.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label required">Procurement Supplier</label>
              <select
                value={selectedSupplier}
                onChange={(e) => setSelectedSupplier(e.target.value)}
                className="form-control"
                required
              >
                <option value="">Select supplier...</option>
                {suppliers.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label required">Quantity to Purchase</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 50"
                  className="form-control"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label required">Unit Purchase Cost (₹)</label>
                <input
                  type="number"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  placeholder="e.g. 450"
                  className="form-control"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label required">Purchase Date</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="form-control"
                required
              />
            </div>

            {quantity && purchasePrice && (
              <div style={{ backgroundColor: 'var(--primary-50)', padding: '0.75rem 1rem', borderRadius: '6px', border: '1px solid var(--primary-200)', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-700)' }}>Calculated Total PO Amount:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                  {formatCurrency(Number(quantity) * Number(purchasePrice))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={saving}
            >
              Save Purchase Order
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Purchases;

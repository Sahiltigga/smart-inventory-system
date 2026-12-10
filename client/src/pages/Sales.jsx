import React, { useState, useEffect } from 'react';
import { Plus, Search, TrendingUp, CheckCircle, AlertCircle, ShoppingCart } from 'lucide-react';
import salesService from '../services/salesService';
import productService from '../services/productService';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';

export const Sales = () => {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Form Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [customer, setCustomer] = useState('');
  const [saleDate, setSaleDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [salesList, prodList] = await Promise.all([
        salesService.getAll(),
        productService.getAll()
      ]);
      setSales(salesList);
      setProducts(prodList);
    } catch (err) {
      console.error('Failed to load sales:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleProductChange = (prodId) => {
    setSelectedProductId(prodId);
    setError('');
    const prod = products.find(p => p.id === prodId);
    if (prod) {
      setSelectedProduct(prod);
      setSellingPrice(prod.price);
    } else {
      setSelectedProduct(null);
      setSellingPrice('');
    }
  };

  const handleRecordSale = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedProductId || !quantity || !sellingPrice) {
      setError('Please fill in all required fields.');
      return;
    }

    const qty = Number(quantity);
    if (qty <= 0) {
      setError('Quantity must be at least 1.');
      return;
    }

    if (selectedProduct && qty > selectedProduct.stock) {
      setError(`Cannot record sale! Requested ${qty} units, but only ${selectedProduct.stock} units are currently in stock.`);
      return;
    }

    try {
      setSaving(true);
      await salesService.create({
        productId: selectedProduct.id,
        quantity: qty,
        sellingPrice: Number(sellingPrice),
        customer: customer || 'Walk-in Customer',
        date: new Date(saleDate).toISOString()
      });

      setIsModalOpen(false);
      setSelectedProductId('');
      setSelectedProduct(null);
      setQuantity('');
      setSellingPrice('');
      setCustomer('');
      setToastMessage(`Sale successfully recorded! ${qty} units deducted from stock.`);
      setTimeout(() => setToastMessage(null), 4000);
      await loadData();
    } catch (err) {
      setError(err.message || 'Failed to process sale.');
    } finally {
      setSaving(false);
    }
  };

  const filteredSales = sales.filter(s =>
    s.product.toLowerCase().includes(search.toLowerCase()) ||
    (s.customer && s.customer.toLowerCase().includes(search.toLowerCase())) ||
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = filteredSales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
  const totalUnits = filteredSales.reduce((sum, s) => sum + (s.quantity || 0), 0);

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
            Sales & Invoicing Ledger
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Record customer sales, automatically deduct inventory, and track billing history
          </p>
        </div>

        <div className="toolbar-actions">
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Record Sale
          </Button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid-3">
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Total Sales Revenue
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {formatCurrency(totalRevenue)}
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Total Units Dispatched
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {totalUnits} Units Sold
          </div>
        </div>
        <div className="card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase' }}>
            Recorded Invoices
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '4px' }}>
            {filteredSales.length} Transactions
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
            placeholder="Search invoice ID, product name, or customer..."
            className="form-control"
          />
        </div>
      </div>

      {/* Sales Table */}
      {loading ? (
        <Loading message="Loading sales ledger..." minHeight="300px" />
      ) : filteredSales.length === 0 ? (
        <EmptyState
          title="No sales transactions recorded"
          description="Click Record Sale to create an invoice and deduct inventory stock."
          actionLabel="Record First Sale"
          onAction={() => setIsModalOpen(true)}
        />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Invoice / Sale ID</th>
                <th>Date</th>
                <th>Product</th>
                <th>Customer / Client</th>
                <th>Units Sold</th>
                <th>Selling Price</th>
                <th>Total Value</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id}>
                  <td>
                    <code style={{ fontSize: '0.78rem', backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px' }}>
                      {sale.id}
                    </code>
                  </td>
                  <td style={{ fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                    {formatDate(sale.date)}
                  </td>
                  <td style={{ fontWeight: 600 }}>{sale.product}</td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--neutral-700)' }}>{sale.customer || 'Walk-in Customer'}</td>
                  <td style={{ fontWeight: 600, color: 'var(--primary-700)' }}>{sale.quantity} units</td>
                  <td>{formatCurrency(sale.sellingPrice)}</td>
                  <td style={{ fontWeight: 700, color: 'var(--neutral-900)' }}>{formatCurrency(sale.totalAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Record Sale Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setError('');
        }}
        title="Record New Customer Sale"
        subtitle="Deduct real-time warehouse inventory and generate transaction invoice"
      >
        <form onSubmit={handleRecordSale}>
          <div className="modal-body">
            {error && (
              <div
                style={{
                  backgroundColor: 'var(--danger-bg)',
                  border: '1px solid var(--danger-border)',
                  color: 'var(--danger-text)',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  fontSize: '0.8125rem',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label required">Select Product Sold</label>
              <select
                value={selectedProductId}
                onChange={(e) => handleProductChange(e.target.value)}
                className="form-control"
                required
              >
                <option value="">Select product...</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                    {p.name} {p.stock <= 0 ? '(OUT OF STOCK)' : `(Available: ${p.stock} units - ₹${p.price})`}
                  </option>
                ))}
              </select>
            </div>

            {/* Available stock indicator */}
            {selectedProduct && (
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: '6px',
                  backgroundColor: selectedProduct.stock > 0 ? 'var(--neutral-50)' : 'var(--danger-bg)',
                  border: '1px solid var(--neutral-200)',
                  marginBottom: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.8125rem'
                }}
              >
                <span>Available Warehouse Stock:</span>
                <strong style={{ color: selectedProduct.stock <= selectedProduct.minimumStock ? 'var(--danger-solid)' : 'var(--success-solid)' }}>
                  {selectedProduct.stock} units
                </strong>
              </div>
            )}

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label required">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 2"
                  className="form-control"
                  min="1"
                  max={selectedProduct ? selectedProduct.stock : undefined}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label required">Selling Unit Price (₹)</label>
                <input
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  placeholder="e.g. 699"
                  className="form-control"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Customer / Client Name</label>
                <input
                  type="text"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="e.g. Infosys Campus Store"
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label required">Sale Date</label>
                <input
                  type="date"
                  value={saleDate}
                  onChange={(e) => setSaleDate(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
            </div>

            {quantity && sellingPrice && (
              <div style={{ backgroundColor: 'var(--primary-50)', padding: '0.75rem 1rem', borderRadius: '6px', border: '1px solid var(--primary-200)', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-700)' }}>Total Invoice Amount:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-900)' }}>
                  {formatCurrency(Number(quantity) * Number(sellingPrice))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <Button
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                setError('');
              }}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={saving}
            >
              Complete Sale
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Sales;

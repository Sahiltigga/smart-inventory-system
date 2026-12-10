import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Eye, MoreVertical } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';
import Modal from '../common/Modal';
import Button from '../common/Button';

export const ProductTable = ({ products = [], onDeleteProduct }) => {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);

  const handleRowClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>Stock</th>
              <th>Min Stock</th>
              <th>Supplier</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '3rem', color: 'var(--neutral-500)' }}>
                  No products found matching your filter criteria.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>
                      {product.name}
                    </div>
                  </td>
                  <td>
                    <code style={{ fontSize: '0.78rem', backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px', color: 'var(--neutral-700)' }}>
                      {product.sku}
                    </code>
                  </td>
                  <td>{product.category}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(product.price)}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: product.stock === 0 ? 'var(--danger-solid)' : product.stock <= product.minimumStock ? 'var(--warning-solid)' : 'var(--neutral-800)' }}>
                      {product.stock}
                    </span>
                  </td>
                  <td style={{ color: 'var(--neutral-500)' }}>{product.minimumStock}</td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--neutral-600)' }}>{product.supplier}</td>
                  <td>
                    <StatusBadge status={product.status} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => handleRowClick(product)}
                        className="btn-ghost"
                        style={{ padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}
                        title="View details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                        className="btn-ghost"
                        style={{ padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', color: 'var(--primary-600)' }}
                        title="Edit product"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct && onDeleteProduct(product)}
                        className="btn-ghost"
                        style={{ padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', color: 'var(--danger-solid)' }}
                        title="Delete product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Product Detail Quick View Modal */}
      {selectedProduct && (
        <Modal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.name}
          subtitle={`SKU: ${selectedProduct.sku}`}
        >
          <div className="modal-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--neutral-50)', borderRadius: '6px' }}>
                <small style={{ color: 'var(--neutral-500)', display: 'block' }}>Category</small>
                <strong>{selectedProduct.category}</strong>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--neutral-50)', borderRadius: '6px' }}>
                <small style={{ color: 'var(--neutral-500)', display: 'block' }}>Unit Price</small>
                <strong>{formatCurrency(selectedProduct.price)}</strong>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--neutral-50)', borderRadius: '6px' }}>
                <small style={{ color: 'var(--neutral-500)', display: 'block' }}>Current Stock</small>
                <strong style={{ color: selectedProduct.stock <= selectedProduct.minimumStock ? 'var(--danger-solid)' : 'inherit' }}>
                  {selectedProduct.stock} units
                </strong>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--neutral-50)', borderRadius: '6px' }}>
                <small style={{ color: 'var(--neutral-500)', display: 'block' }}>Min / Max Stock</small>
                <strong>{selectedProduct.minimumStock} / {selectedProduct.maximumStock} units</strong>
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <small style={{ color: 'var(--neutral-500)', display: 'block', marginBottom: '4px' }}>Primary Supplier</small>
              <div style={{ fontWeight: 500 }}>{selectedProduct.supplier}</div>
            </div>

            {selectedProduct.description && (
              <div style={{ marginBottom: '1rem' }}>
                <small style={{ color: 'var(--neutral-500)', display: 'block', marginBottom: '4px' }}>Description</small>
                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-700)', lineHeight: 1.5 }}>
                  {selectedProduct.description}
                </p>
              </div>
            )}
          </div>
          <div className="modal-footer">
            <Button variant="secondary" onClick={() => setSelectedProduct(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                const id = selectedProduct.id;
                setSelectedProduct(null);
                navigate(`/products/edit/${id}`);
              }}
            >
              Edit Product
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
};

export default ProductTable;

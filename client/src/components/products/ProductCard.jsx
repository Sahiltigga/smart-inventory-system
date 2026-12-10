import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Edit2, Trash2, ArrowRight } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../common/Button';

export const ProductCard = ({ product, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-700)', backgroundColor: 'var(--primary-50)', padding: '2px 8px', borderRadius: '4px' }}>
            {product.category}
          </span>
          <StatusBadge status={product.status} />
        </div>

        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--neutral-900)', marginBottom: '0.25rem' }}>
          {product.name}
        </h4>
        <div style={{ fontSize: '0.78rem', color: 'var(--neutral-500)', marginBottom: '1rem' }}>
          SKU: <code>{product.sku}</code>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', backgroundColor: 'var(--neutral-50)', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--neutral-500)', display: 'block' }}>Unit Price</span>
            <strong style={{ fontSize: '0.9rem', color: 'var(--neutral-900)' }}>{formatCurrency(product.price)}</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--neutral-500)', display: 'block' }}>In Stock</span>
            <strong style={{ fontSize: '0.9rem', color: product.stock <= product.minimumStock ? 'var(--danger-solid)' : 'var(--neutral-900)' }}>
              {product.stock} units
            </strong>
          </div>
        </div>

        <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', marginBottom: '0.5rem' }}>
          Supplier: <strong style={{ color: 'var(--neutral-700)' }}>{product.supplier}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--neutral-100)' }}>
        <button
          onClick={() => onDelete && onDelete(product)}
          className="btn-ghost"
          style={{ padding: '4px 8px', fontSize: '0.75rem', color: 'var(--danger-solid)' }}
        >
          <Trash2 size={14} /> Delete
        </button>
        <Button
          size="sm"
          variant="secondary"
          icon={Edit2}
          onClick={() => navigate(`/products/edit/${product.id}`)}
        >
          Edit
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
